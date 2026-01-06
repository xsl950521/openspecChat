<template>
  <section class="card">
    <header class="card-header">
      <h2 class="card-title">聊天</h2>
      <p class="card-subtitle">这里会按时间排序展示你最近的对话。</p>
    </header>
    <div v-if="conversations.length === 0" class="chat-empty">
      <p>还没有任何聊天记录。</p>
      <p class="chat-empty-sub">可以先从「附近」认识新朋友，再回到这里继续对话。</p>
    </div>
    <div v-else class="chat-list">
      <article
        v-for="c in conversationsSorted"
        :key="c.id"
        class="chat-item"
        @click="openConversation(c.id)"
      >
        <div class="chat-avatar">{{ c.initial }}</div>
        <div class="chat-main">
          <div class="chat-row">
            <span class="chat-name">{{ c.name }}</span>
            <span class="chat-time">{{ c.time }}</span>
          </div>
          <p class="chat-snippet">{{ c.lastMessage }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

type Conversation = {
  id: number;
  name: string;
  initial: string;
  lastMessage: string;
  time: string;
  timestamp: number;
};

const conversations: Conversation[] = [
  {
    id: 1,
    name: "阿青",
    initial: "青",
    lastMessage: "周末要不要一起去新开的咖啡馆看看？",
    time: "昨天",
    timestamp: Date.now() - 1000 * 60 * 60 * 20
  },
  {
    id: 2,
    name: "Leo",
    initial: "L",
    lastMessage: "那部电影的结局我真的没想到，下次可以一起刷第二遍～",
    time: "周二",
    timestamp: Date.now() - 1000 * 60 * 60 * 80
  },
  {
    id: 3,
    name: "小满",
    initial: "满",
    lastMessage: "夜跑路线我已经画好啦，有空一起试试？",
    time: "周一",
    timestamp: Date.now() - 1000 * 60 * 60 * 120
  }
];

const conversationsSorted = computed(() =>
  [...conversations].sort((a, b) => b.timestamp - a.timestamp)
);

function openConversation(id: number) {
  router.push(`/chat/${id}`);
}
</script>

<style scoped>
.chat-empty {
  text-align: center;
  font-size: 13px;
  color: #cbd5f5;
}

.chat-empty-sub {
  margin-top: 6px;
  font-size: 12px;
  color: #9ca3af;
}

.chat-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.chat-item {
  display: flex;
  gap: 10px;
  padding: 10px 10px;
  border-radius: 16px;
  background: radial-gradient(circle at top left, rgba(37, 99, 235, 0.16), #020617);
  border: 1px solid rgba(148, 163, 184, 0.28);
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.16s ease, background 0.16s ease;
}

.chat-item:active {
  transform: translateY(1px) scale(0.99);
  box-shadow: none;
}

.chat-avatar {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: linear-gradient(135deg, #0ea5e9, #6366f1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #e0f2fe;
  box-shadow: 0 10px 22px rgba(59, 130, 246, 0.7);
}

.chat-main {
  flex: 1;
  min-width: 0;
}

.chat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.chat-name {
  font-size: 14px;
  font-weight: 600;
}

.chat-time {
  font-size: 11px;
  color: #9ca3af;
}

.chat-snippet {
  margin: 0;
  font-size: 12px;
  color: #cbd5f5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>


