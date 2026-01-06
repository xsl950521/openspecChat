<template>
  <div class="chat-detail">
    <!-- 顶部导航栏 -->
    <header class="chat-header">
      <button class="back-btn" @click="goBack">
        <span>←</span>
      </button>
      <div class="chat-header-info">
        <div class="chat-header-avatar">{{ conversationInfo?.initial || "?" }}</div>
        <span class="chat-header-name">{{ conversationInfo?.name || "未知用户" }}</span>
      </div>
    </header>

    <!-- 消息列表容器 -->
    <div class="messages-container" ref="messagesContainer">
      <div v-if="loading" class="loading">加载中...</div>
      <div v-else-if="messages.length === 0" class="empty-messages">
        <p>还没有消息，开始对话吧～</p>
      </div>
      <div v-else class="messages-list">
        <div
          v-for="msg in messages"
          :key="msg.id"
          class="message-item"
          :class="{ 'message-me': msg.senderId === 'me', 'message-other': msg.senderId === 'other' }"
        >
          <!-- 头像 -->
          <div
            v-if="msg.senderId === 'other'"
            class="message-avatar"
            @click="goToUserDetail(otherUserId)"
          >
            {{ conversationInfo?.initial || "?" }}
          </div>
          <div v-else class="message-avatar message-avatar-me">
            {{ myAvatarInitial }}
          </div>
          <!-- 消息气泡 -->
          <div class="message-bubble" :class="{ 'bubble-me': msg.senderId === 'me', 'bubble-other': msg.senderId === 'other' }">
            <p class="message-content">{{ msg.content }}</p>
            <span class="message-time">{{ formatTime(msg.timestamp) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部输入栏（占位，后续可扩展） -->
    <div class="input-bar">
      <input
        v-model="inputText"
        class="input-field"
        type="text"
        placeholder="输入消息..."
        @keyup.enter="handleSend"
      />
      <button class="send-btn" @click="handleSend" :disabled="!inputText.trim() || sending">
        {{ sending ? "发送中..." : "发送" }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUpdated, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getMessages, getConversationInfo, sendMessage, getUserIdByConversationId, type Message, type ConversationInfo } from "../api/mockChat";
import { getCurrentProfile } from "../api/mockAuth";

const route = useRoute();
const router = useRouter();

const conversationId = computed(() => {
  const id = route.params.conversationId;
  return typeof id === "string" ? parseInt(id, 10) : Number(id);
});

const conversationInfo = ref<ConversationInfo | null>(null);
const messages = ref<Message[]>([]);
const loading = ref(true);
const inputText = ref("");
const sending = ref(false);
const messagesContainer = ref<HTMLElement | null>(null);
const otherUserId = ref<number | null>(null);

// 获取当前用户头像首字
const myAvatarInitial = computed(() => {
  const profile = getCurrentProfile();
  if (profile?.nickname) {
    return profile.nickname.charAt(0).toUpperCase();
  }
  return "我";
});

// 格式化时间显示
function formatTime(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const date = new Date(timestamp);
  const hours = date.getHours();
  const minutes = date.getMinutes();

  if (diff < 1000 * 60 * 60) {
    // 1小时内：显示分钟
    const mins = Math.floor(diff / (1000 * 60));
    return mins < 1 ? "刚刚" : `${mins}分钟前`;
  } else if (diff < 1000 * 60 * 60 * 24) {
    // 今天：显示时间
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
  } else if (diff < 1000 * 60 * 60 * 24 * 2) {
    // 昨天
    return `昨天 ${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
  } else {
    // 更早：显示日期
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${month}/${day} ${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
  }
}

// 滚动到底部
function scrollToBottom() {
  if (messagesContainer.value) {
    setTimeout(() => {
      messagesContainer.value!.scrollTop = messagesContainer.value!.scrollHeight;
    }, 50);
  }
}

// 加载会话信息和消息
async function loadData() {
  loading.value = true;
  try {
    const [info, msgList, userId] = await Promise.all([
      getConversationInfo(conversationId.value),
      getMessages(conversationId.value),
      getUserIdByConversationId(conversationId.value)
    ]);
    conversationInfo.value = info;
    messages.value = msgList;
    otherUserId.value = userId;
  } catch (error) {
    console.error("加载聊天数据失败:", error);
  } finally {
    loading.value = false;
    scrollToBottom();
  }
}

// 跳转到用户详情页
function goToUserDetail(userId: number | null) {
  if (userId) {
    router.push(`/user/${userId}`);
  }
}

// 发送消息
async function handleSend() {
  const text = inputText.value.trim();
  if (!text || sending.value) return;

  sending.value = true;
  try {
    const newMessage = await sendMessage(conversationId.value, text);
    messages.value.push(newMessage);
    inputText.value = "";
    scrollToBottom();
  } catch (error: any) {
    console.error("发送消息失败:", error);
    alert(error?.message || "发送失败，请稍后重试");
  } finally {
    sending.value = false;
  }
}

// 返回聊天列表
function goBack() {
  router.push("/chat");
}

onMounted(() => {
  loadData();
});

onUpdated(() => {
  scrollToBottom();
});
</script>

<style scoped>
.chat-detail {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: radial-gradient(circle at top, #1e3a8a, #020617);
  color: var(--color-text);
}

.chat-header {
  display: flex;
  align-items: center;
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
  margin-right: 12px;
}

.back-btn:active {
  transform: scale(0.95);
  background: rgba(37, 99, 235, 0.35);
}

.chat-header-info {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
}

.chat-header-avatar {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: linear-gradient(135deg, #0ea5e9, #6366f1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: #e0f2fe;
  box-shadow: 0 8px 18px rgba(59, 130, 246, 0.6);
}

.chat-header-name {
  font-size: 16px;
  font-weight: 600;
}

.messages-container {
  flex: 1;
  overflow-y: auto;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  scroll-behavior: smooth;
}

.loading,
.empty-messages {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
  font-size: 14px;
}

.messages-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.message-item {
  display: flex;
  width: 100%;
}

.message-item.message-me {
  justify-content: flex-end;
}

.message-item.message-other {
  justify-content: flex-start;
}

.message-avatar {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: linear-gradient(135deg, #0ea5e9, #6366f1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: #e0f2fe;
  box-shadow: 0 8px 18px rgba(59, 130, 246, 0.6);
  flex-shrink: 0;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.16s ease;
  margin-right: 8px;
}

.message-avatar.message-avatar-me {
  margin-right: 0;
  margin-left: 8px;
  cursor: default;
}

.message-avatar:not(.message-avatar-me):active {
  transform: scale(0.95);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.8);
}

.message-item.message-me .message-avatar {
  order: 2;
}

.message-item.message-other .message-avatar {
  order: 0;
}

.message-bubble {
  max-width: 75%;
  padding: 10px 14px;
  border-radius: 18px;
  word-wrap: break-word;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: transform 0.12s ease;
}

.message-bubble:active {
  transform: scale(0.98);
}

.bubble-other {
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.25), rgba(59, 130, 246, 0.2));
  border: 1px solid rgba(148, 163, 184, 0.3);
  color: #e0f2fe;
}

.bubble-me {
  background: linear-gradient(135deg, #2563eb, #38bdf8);
  color: #f9fafb;
  border: 1px solid rgba(59, 130, 246, 0.4);
}

.message-content {
  margin: 0 0 4px;
  font-size: 15px;
  line-height: 1.5;
}

.message-time {
  font-size: 11px;
  opacity: 0.75;
  display: block;
  text-align: right;
  margin-top: 4px;
}

.bubble-other .message-time {
  text-align: left;
}

.input-bar {
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  background: linear-gradient(145deg, rgba(15, 23, 42, 0.98), rgba(15, 23, 42, 0.95));
  border-top: 1px solid rgba(148, 163, 184, 0.22);
  backdrop-filter: blur(24px);
}

.input-field {
  flex: 1;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.5);
  padding: 10px 16px;
  font-size: 14px;
  color: var(--color-text);
  background: radial-gradient(circle at top left, rgba(37, 99, 235, 0.16), #020617);
  outline: none;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.input-field:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.7);
}

.send-btn {
  padding: 10px 20px;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, #2563eb, #38bdf8);
  color: #f9fafb;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.16s ease, opacity 0.16s ease;
  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.5);
}

.send-btn:disabled {
  opacity: 0.5;
  cursor: default;
}

.send-btn:active:not(:disabled) {
  transform: translateY(1px) scale(0.98);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);
}
</style>

