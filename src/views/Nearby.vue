<template>
  <section class="card">
    <header class="card-header">
      <div class="header-top">
        <h2 class="card-title">附近的人</h2>
        <div class="header-actions">
          <div class="filter-dropdown" ref="dropdownRef">
            <button class="filter-btn" @click="toggleDropdown">
              <span>☰</span>
            </button>
            <div v-if="showDropdown" class="dropdown-menu">
              <button
                class="dropdown-item"
                :class="{ active: viewMode === 'list' }"
                @click="setViewMode('list')"
              >
                列表模式
              </button>
              <button
                class="dropdown-item"
                :class="{ active: viewMode === 'grid' }"
                @click="setViewMode('grid')"
              >
                宫格模式
              </button>
            </div>
          </div>
        </div>
      </div>
      <p class="card-subtitle">看看身边正在使用蓝色交友的 Ta 们。</p>
    </header>

    <!-- 搜索框 -->
    <div class="search-section">
      <input
        v-model="searchKeyword"
        class="search-input"
        type="text"
        placeholder="搜索用户昵称..."
        @input="handleSearch"
      />
    </div>

    <!-- 列表模式 -->
    <div v-if="viewMode === 'list' && filteredUsers.length > 0" class="nearby-list">
      <article
        v-for="user in filteredUsers"
        :key="user.id"
        class="nearby-item"
        @click="goToUserDetail(user.id)"
      >
        <div class="nearby-avatar">{{ user.initial }}</div>
        <div class="nearby-main">
          <div class="nearby-row">
            <span class="nearby-name">{{ user.name }}</span>
            <span class="nearby-distance">{{ user.distance }}</span>
          </div>
          <p class="nearby-bio">{{ user.bio }}</p>
        </div>
      </article>
    </div>

    <!-- 宫格模式 -->
    <div v-else-if="viewMode === 'grid' && filteredUsers.length > 0" class="nearby-grid">
      <article
        v-for="user in filteredUsers"
        :key="user.id"
        class="grid-item"
        @click="goToUserDetail(user.id)"
      >
        <div class="grid-avatar">{{ user.initial }}</div>
        <div class="grid-name">{{ user.name }}</div>
        <div class="grid-distance">{{ user.distance }}</div>
      </article>
    </div>

    <!-- 空结果提示 -->
    <div v-else class="empty-result">
      <p>{{ searchKeyword ? "没有找到匹配的用户" : "暂无附近的人" }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { getNearbyUsers, searchUsers, type NearbyUser } from "../api/mockNearby";

const router = useRouter();

const users = ref<NearbyUser[]>([]);
const searchKeyword = ref("");
const viewMode = ref<"list" | "grid">("list");
const showDropdown = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);

const filteredUsers = computed(() => {
  if (!searchKeyword.value.trim()) {
    return users.value;
  }
  const keyword = searchKeyword.value.toLowerCase().trim();
  return users.value.filter((user) => user.name.toLowerCase().includes(keyword));
});

function toggleDropdown() {
  showDropdown.value = !showDropdown.value;
}

function setViewMode(mode: "list" | "grid") {
  viewMode.value = mode;
  showDropdown.value = false;
  // 保存展示模式到 localStorage
  localStorage.setItem("nearby-view-mode", mode);
}

function handleSearch() {
  // 实时搜索已在 computed 中处理
}

function goToUserDetail(userId: number) {
  router.push(`/user/${userId}`);
}

// 点击外部关闭下拉菜单
function handleClickOutside(event: MouseEvent) {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    showDropdown.value = false;
  }
}

onMounted(async () => {
  // 从 localStorage 读取保存的展示模式
  const savedViewMode = localStorage.getItem("nearby-view-mode");
  if (savedViewMode === "list" || savedViewMode === "grid") {
    viewMode.value = savedViewMode;
  }
  
  users.value = await getNearbyUsers();
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<style scoped>
.header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.header-actions {
  position: relative;
}

.filter-dropdown {
  position: relative;
}

.filter-btn {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.5);
  background: radial-gradient(circle at top left, rgba(37, 99, 235, 0.16), #020617);
  color: #e0f2fe;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.12s ease, background 0.16s ease;
}

.filter-btn:active {
  transform: scale(0.95);
  background: rgba(37, 99, 235, 0.3);
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  background: linear-gradient(145deg, rgba(15, 23, 42, 0.98), rgba(15, 23, 42, 0.95));
  border: 1px solid rgba(148, 163, 184, 0.3);
  border-radius: 12px;
  padding: 6px;
  min-width: 120px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(24px);
  z-index: 100;
}

.dropdown-item {
  width: 100%;
  padding: 10px 14px;
  border: none;
  background: transparent;
  color: #e0f2fe;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  border-radius: 8px;
  transition: background 0.16s ease;
}

.dropdown-item:hover {
  background: rgba(37, 99, 235, 0.2);
}

.dropdown-item.active {
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.3), rgba(59, 130, 246, 0.2));
  color: #bfdbfe;
}

.search-section {
  margin-bottom: 16px;
}

.search-input {
  width: 100%;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.5);
  padding: 10px 16px;
  font-size: 14px;
  color: var(--color-text);
  background: radial-gradient(circle at top left, rgba(37, 99, 235, 0.16), #020617);
  outline: none;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.search-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.7);
}

.nearby-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.nearby-item {
  display: flex;
  gap: 10px;
  padding: 10px 10px;
  border-radius: 16px;
  background: radial-gradient(circle at top left, rgba(37, 99, 235, 0.16), #020617);
  border: 1px solid rgba(148, 163, 184, 0.28);
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.16s ease, background 0.16s ease;
}

.nearby-item:active {
  transform: translateY(1px) scale(0.99);
  box-shadow: none;
}

.nearby-avatar {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: linear-gradient(135deg, #2563eb, #38bdf8);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #e0f2fe;
  box-shadow: 0 10px 22px rgba(37, 99, 235, 0.7);
  flex-shrink: 0;
}

.nearby-main {
  flex: 1;
  min-width: 0;
}

.nearby-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.nearby-name {
  font-size: 14px;
  font-weight: 600;
}

.nearby-distance {
  font-size: 12px;
  color: #93c5fd;
}

.nearby-bio {
  margin: 0;
  font-size: 12px;
  color: #cbd5f5;
}

.nearby-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.grid-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 12px;
  border-radius: 16px;
  background: radial-gradient(circle at top left, rgba(37, 99, 235, 0.16), #020617);
  border: 1px solid rgba(148, 163, 184, 0.28);
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.16s ease, background 0.16s ease;
}

.grid-item:active {
  transform: translateY(1px) scale(0.98);
  box-shadow: none;
}

.grid-avatar {
  width: 56px;
  height: 56px;
  border-radius: 999px;
  background: linear-gradient(135deg, #2563eb, #38bdf8);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #e0f2fe;
  box-shadow: 0 10px 22px rgba(37, 99, 235, 0.7);
  margin-bottom: 8px;
}

.grid-name {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
  text-align: center;
}

.grid-distance {
  font-size: 11px;
  color: #93c5fd;
}

.empty-result {
  text-align: center;
  padding: 40px 20px;
  color: #9ca3af;
  font-size: 14px;
}
</style>
