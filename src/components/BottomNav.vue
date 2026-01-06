<template>
  <nav class="bottom-nav">
    <button
      v-for="item in items"
      :key="item.name"
      type="button"
      class="bottom-nav-item"
      :class="{ active: current === item.name }"
      @click="go(item.path)"
    >
      <span class="bottom-nav-icon">{{ item.icon }}</span>
      <span class="bottom-nav-label">{{ item.label }}</span>
    </button>
  </nav>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const items = [
  { name: "nearby", label: "附近", path: "/nearby", icon: "📍" },
  { name: "chat", label: "聊天", path: "/chat", icon: "💬" },
  { name: "feed", label: "动态", path: "/feed", icon: "✨" },
  { name: "profile", label: "我的", path: "/profile", icon: "👤" }
] as const;

const current = computed(() => route.name as string | undefined);

function go(path: string) {
  if (route.path === path) return;
  router.push(path);
}
</script>

<style scoped>
.bottom-nav {
  position: sticky;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 480px;
  margin: 0 auto env(safe-area-inset-bottom);
  padding: 6px 10px 8px;
  display: flex;
  gap: 8px;
  justify-content: space-between;
  background: radial-gradient(circle at top, rgba(15, 23, 42, 0.98), rgba(15, 23, 42, 0.96));
  border-top: 1px solid rgba(148, 163, 184, 0.35);
  backdrop-filter: blur(18px);
}

.bottom-nav-item {
  flex: 1;
  border: none;
  background: transparent;
  color: #e5e7eb;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 6px 4px;
  border-radius: 999px;
  font-size: 11px;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease, transform 0.12s ease,
    box-shadow 0.16s ease;
}

.bottom-nav-item.active {
  background: linear-gradient(135deg, #2563eb, #38bdf8);
  color: #f9fafb;
  box-shadow: 0 10px 20px rgba(37, 99, 235, 0.6);
}

.bottom-nav-item:active {
  transform: translateY(1px) scale(0.98);
  box-shadow: none;
}

.bottom-nav-icon {
  font-size: 16px;
  line-height: 1.1;
  margin-bottom: 2px;
}

.bottom-nav-label {
  letter-spacing: 0.04em;
}
</style>


