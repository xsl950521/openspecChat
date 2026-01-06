// 消息数据模型与本地模拟 API

export type Message = {
  id: number;
  conversationId: number;
  senderId: "me" | "other";
  content: string;
  timestamp: number;
};

export type ConversationInfo = {
  id: number;
  name: string;
  initial: string;
};

// 模拟消息数据（按会话 ID 组织）
const messagesByConversation: Record<number, Message[]> = {
  1: [
    {
      id: 1,
      conversationId: 1,
      senderId: "other",
      content: "你好！在附近看到你的资料，感觉我们兴趣很相似呢～",
      timestamp: Date.now() - 1000 * 60 * 60 * 48
    },
    {
      id: 2,
      conversationId: 1,
      senderId: "me",
      content: "你好！我也注意到你了，很高兴认识你 😊",
      timestamp: Date.now() - 1000 * 60 * 60 * 47
    },
    {
      id: 3,
      conversationId: 1,
      senderId: "other",
      content: "周末要不要一起去新开的咖啡馆看看？听说那里的拿铁很不错",
      timestamp: Date.now() - 1000 * 60 * 60 * 20
    },
    {
      id: 4,
      conversationId: 1,
      senderId: "me",
      content: "好呀！听起来不错，周末我也有空",
      timestamp: Date.now() - 1000 * 60 * 60 * 19
    }
  ],
  2: [
    {
      id: 5,
      conversationId: 2,
      senderId: "other",
      content: "那部电影的结局我真的没想到，下次可以一起刷第二遍～",
      timestamp: Date.now() - 1000 * 60 * 60 * 80
    },
    {
      id: 6,
      conversationId: 2,
      senderId: "me",
      content: "哈哈，我也被震撼到了！确实值得二刷",
      timestamp: Date.now() - 1000 * 60 * 60 * 79
    }
  ],
  3: [
    {
      id: 7,
      conversationId: 3,
      senderId: "other",
      content: "夜跑路线我已经画好啦，有空一起试试？",
      timestamp: Date.now() - 1000 * 60 * 60 * 120
    },
    {
      id: 8,
      conversationId: 3,
      senderId: "me",
      content: "太好了！我正想找新的跑步路线呢",
      timestamp: Date.now() - 1000 * 60 * 60 * 119
    },
    {
      id: 9,
      conversationId: 3,
      senderId: "other",
      content: "那明天晚上怎么样？",
      timestamp: Date.now() - 1000 * 60 * 60 * 118
    }
  ]
};

// 会话信息映射
const conversationInfoMap: Record<number, ConversationInfo> = {
  1: { id: 1, name: "阿青", initial: "青" },
  2: { id: 2, name: "Leo", initial: "L" },
  3: { id: 3, name: "小满", initial: "满" }
};

// 用户ID到会话ID的映射（用于从用户详情页发起聊天）
const userIdToConversationIdMap: Record<number, number> = {
  1: 1, // 阿青 -> 会话1
  2: 2, // Leo -> 会话2
  3: 3  // 小满 -> 会话3
};

// 会话ID到用户ID的反向映射（用于从会话ID获取对方用户ID）
const conversationIdToUserIdMap: Record<number, number> = {
  1: 1, // 会话1 -> 阿青
  2: 2, // 会话2 -> Leo
  3: 3  // 会话3 -> 小满
};

/**
 * 获取指定会话的消息列表
 */
export function getMessages(conversationId: number): Promise<Message[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const messages = messagesByConversation[conversationId] || [];
      // 按时间排序（从旧到新）
      resolve([...messages].sort((a, b) => a.timestamp - b.timestamp));
    }, 300);
  });
}

/**
 * 获取会话信息
 */
export function getConversationInfo(conversationId: number): Promise<ConversationInfo | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(conversationInfoMap[conversationId] || null);
    }, 100);
  });
}

/**
 * 发送消息（模拟）
 */
export function sendMessage(
  conversationId: number,
  content: string
): Promise<Message> {
  return new Promise((resolve, reject) => {
    if (!content.trim()) {
      reject(new Error("消息内容不能为空"));
      return;
    }

    setTimeout(() => {
      const newMessage: Message = {
        id: Date.now(),
        conversationId,
        senderId: "me",
        content: content.trim(),
        timestamp: Date.now()
      };

      // 添加到消息列表
      if (!messagesByConversation[conversationId]) {
        messagesByConversation[conversationId] = [];
      }
      messagesByConversation[conversationId].push(newMessage);

      resolve(newMessage);
    }, 200);
  });
}

/**
 * 根据用户ID获取或创建聊天会话
 * @param userId 目标用户ID
 * @param userInfo 可选的用户信息（用于创建新会话时设置会话信息）
 * @returns 会话ID
 */
export function getOrCreateConversationByUserId(
  userId: number,
  userInfo?: { name: string; initial: string }
): Promise<number> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // 如果已存在映射，直接返回会话ID
      if (userIdToConversationIdMap[userId]) {
        resolve(userIdToConversationIdMap[userId]);
        return;
      }

      // 创建新会话
      const newConversationId = Math.max(...Object.keys(conversationInfoMap).map(Number), 0) + 1;
      userIdToConversationIdMap[userId] = newConversationId;
      conversationIdToUserIdMap[newConversationId] = userId;
      
      // 设置会话信息（如果提供了用户信息则使用，否则使用默认值）
      conversationInfoMap[newConversationId] = {
        id: newConversationId,
        name: userInfo?.name || "新用户",
        initial: userInfo?.initial || "?"
      };
      
      // 初始化空消息列表
      messagesByConversation[newConversationId] = [];

      resolve(newConversationId);
    }, 200);
  });
}

/**
 * 根据会话ID获取对方用户ID
 * @param conversationId 会话ID
 * @returns 对方用户ID，如果不存在则返回 null
 */
export function getUserIdByConversationId(conversationId: number): Promise<number | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(conversationIdToUserIdMap[conversationId] || null);
    }, 100);
  });
}

