<template>
  <div class="user-detail">
    <!-- 顶部导航栏 -->
    <header class="detail-header">
      <button class="back-btn" @click="goBack">
        <span>←</span>
      </button>
      <span class="header-title">用户资料</span>
      <div style="width: 36px"></div>
    </header>

    <!-- 内容区域 -->
    <div v-if="loading" class="loading">加载中...</div>
    <div v-else-if="!user" class="error">用户不存在</div>
    <div v-else class="detail-content">
      <!-- 用户头像和基本信息 -->
      <div class="user-header">
        <div class="user-avatar-large">{{ user.initial }}</div>
        <h2 class="user-name">{{ user.name }}</h2>
        <div class="user-meta">
          <span class="meta-item">{{ user.gender }}</span>
          <span class="meta-item">{{ user.age }}岁</span>
          <span class="meta-item">{{ user.distance }}</span>
        </div>
      </div>

      <!-- 简介 -->
      <div class="detail-section">
        <h3 class="section-title">简介</h3>
        <p class="section-content">{{ user.bio }}</p>
      </div>

      <!-- 兴趣标签 -->
      <div v-if="user.tags && user.tags.length > 0" class="detail-section">
        <h3 class="section-title">兴趣标签</h3>
        <div class="tags-list">
          <span v-for="tag in user.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </div>

      <!-- 自我介绍 -->
      <div v-if="user.intro" class="detail-section">
        <h3 class="section-title">自我介绍</h3>
        <p class="section-content intro-text">{{ user.intro }}</p>
      </div>
    </div>

    <!-- 底部操作栏 -->
    <div v-if="user" class="detail-actions">
      <button class="chat-btn" @click="startChat" :disabled="starting">
        {{ starting ? "准备中..." : "开始聊天" }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getUserById, type NearbyUser } from "../api/mockNearby";
import { getOrCreateConversationByUserId } from "../api/mockChat";

const route = useRoute();
const router = useRouter();

const userId = computed(() => {
  const id = route.params.userId;
  return typeof id === "string" ? parseInt(id, 10) : Number(id);
});

const user = ref<NearbyUser | null>(null);
const loading = ref(true);
const starting = ref(false);

function goBack() {
  router.back();
}

async function startChat() {
  if (!user.value || starting.value) return;

  starting.value = true;
  try {
    const conversationId = await getOrCreateConversationByUserId(user.value.id, {
      name: user.value.name,
      initial: user.value.initial
    });
    router.push(`/chat/${conversationId}`);
  } catch (error: any) {
    console.error("发起聊天失败:", error);
    alert(error?.message || "发起聊天失败，请稍后重试");
  } finally {
    starting.value = false;
  }
}

onMounted(async () => {
  loading.value = true;
  try {
    const userData = await getUserById(userId.value);
    user.value = userData;
  } catch (error) {
    console.error("加载用户信息失败:", error);
  } finally {
    loading.value = false;
  }
});
</script>


<style scoped>
.user-detail {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: radial-gradient(circle at top, #1e3a8a, #020617);
  color: var(--color-text);
}

.detail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: linear-gradient(145deg, rgba(15, 23, 42, 0.98), rgba(15, 23, 42, 0.95));
  border-bottom: 1px solid rgba(148, 163, 184, 0.22);
  backdrop-filter: blur(24px);
}

.back-btn {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: none;
  background: rgba(37, 99, 235, 0.2);
  color: #e0f2fe;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.12s ease, background 0.16s ease;
}

.back-btn:active {
  transform: scale(0.95);
  background: rgba(37, 99, 235, 0.35);
}

.header-title {
  font-size: 16px;
  font-weight: 600;
}

.loading,
.error {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
  font-size: 14px;
}

.detail-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px 16px;
}

.user-header {
  text-align: center;
  margin-bottom: 24px;
}

.user-avatar-large {
  width: 80px;
  height: 80px;
  border-radius: 999px;
  background: linear-gradient(135deg, #2563eb, #38bdf8);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  color: #e0f2fe;
  box-shadow: 0 14px 32px rgba(37, 99, 235, 0.7);
  margin: 0 auto 12px;
}

.user-name {
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 8px;
}

.user-meta {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.meta-item {
  font-size: 13px;
  color: #93c5fd;
  padding: 4px 10px;
  background: rgba(37, 99, 235, 0.15);
  border-radius: 999px;
}

.detail-section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #bfdbfe;
  margin: 0 0 8px;
}

.section-content {
  font-size: 14px;
  line-height: 1.6;
  color: #e0f2fe;
  margin: 0;
}

.intro-text {
  white-space: pre-wrap;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  background: rgba(37, 99, 235, 0.2);
  color: #bfdbfe;
  border: 1px solid rgba(59, 130, 246, 0.3);
}

.detail-actions {
  padding: 16px;
  background: linear-gradient(145deg, rgba(15, 23, 42, 0.98), rgba(15, 23, 42, 0.95));
  border-top: 1px solid rgba(148, 163, 184, 0.22);
  backdrop-filter: blur(24px);
}

.chat-btn {
  width: 100%;
  padding: 14px;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, #2563eb, #38bdf8);
  color: #f9fafb;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.16s ease, opacity 0.16s ease;
  box-shadow: 0 8px 24px rgba(37, 99, 235, 0.5);
}

.chat-btn:disabled {
  opacity: 0.6;
  cursor: default;
}

.chat-btn:active:not(:disabled) {
  transform: translateY(1px) scale(0.98);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);
}
</style>

