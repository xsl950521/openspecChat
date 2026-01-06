// 附近用户数据模型与本地模拟 API

export type NearbyUser = {
  id: number;
  name: string;
  initial: string;
  distance: string;
  bio: string;
  gender: "男" | "女" | "保密";
  age: number;
  tags: string[];
  intro: string;
};

// 模拟附近用户数据
const nearbyUsers: NearbyUser[] = [
  {
    id: 1,
    name: "阿青",
    initial: "青",
    distance: "300m",
    bio: "周末喜欢咖啡馆看书，也爱露营和桌游。",
    gender: "女",
    age: 26,
    tags: ["阅读", "咖啡", "露营", "桌游"],
    intro: "喜欢在周末找一家安静的咖啡馆，点一杯拿铁，翻开一本喜欢的书。也喜欢和朋友一起去露营，晚上围着篝火聊天。最近迷上了桌游，欢迎一起玩～"
  },
  {
    id: 2,
    name: "Leo",
    initial: "L",
    distance: "850m",
    bio: "电影爱好者，正在寻找一起刷新片和跑步的伙伴。",
    gender: "男",
    age: 28,
    tags: ["电影", "跑步", "健身"],
    intro: "每周都会去电影院看新片，特别喜欢悬疑和科幻题材。平时也喜欢夜跑，一般晚上8点左右会在附近公园跑步，有同好的话可以一起～"
  },
  {
    id: 3,
    name: "小满",
    initial: "满",
    distance: "1.2km",
    bio: "城市里安静的生活观察者，喜欢摄影与夜间散步。",
    gender: "女",
    age: 24,
    tags: ["摄影", "散步", "音乐"],
    intro: "喜欢用相机记录生活中的美好瞬间，尤其是傍晚和夜晚的城市风景。经常一个人带着耳机在附近散步，享受安静的时光。"
  },
  {
    id: 4,
    name: "小明",
    initial: "明",
    distance: "500m",
    bio: "程序员，喜欢编程和打游戏，也爱看动漫。",
    gender: "男",
    age: 27,
    tags: ["编程", "游戏", "动漫"],
    intro: "白天写代码，晚上打游戏看动漫，周末偶尔会去漫展。最近在学前端，有同行的朋友可以一起交流技术～"
  },
  {
    id: 5,
    name: "小雨",
    initial: "雨",
    distance: "2.1km",
    bio: "喜欢烘焙和做手工，周末会做各种小点心。",
    gender: "女",
    age: 25,
    tags: ["烘焙", "手工", "美食"],
    intro: "周末最喜欢的事情就是做烘焙，会尝试各种新的配方。也喜欢做手工，比如编织、拼图等。做好的点心会分享给朋友，欢迎一起交流～"
  }
];

/**
 * 获取附近用户列表
 */
export function getNearbyUsers(): Promise<NearbyUser[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...nearbyUsers]);
    }, 300);
  });
}

/**
 * 按昵称模糊搜索用户
 */
export function searchUsers(keyword: string): Promise<NearbyUser[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!keyword.trim()) {
        resolve([...nearbyUsers]);
        return;
      }

      const lowerKeyword = keyword.toLowerCase().trim();
      const filtered = nearbyUsers.filter((user) =>
        user.name.toLowerCase().includes(lowerKeyword)
      );
      resolve(filtered);
    }, 200);
  });
}

/**
 * 根据用户ID获取用户信息
 */
export function getUserById(userId: number): Promise<NearbyUser | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = nearbyUsers.find((u) => u.id === userId);
      resolve(user || null);
    }, 150);
  });
}

