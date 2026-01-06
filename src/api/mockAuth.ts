export type RegisterPayload = {
  mode: "phone" | "email";
  phone?: string;
  email?: string;
  password: string;
};

export type LoginPayload = {
  identifier: string;
  password: string;
};

export type Profile = {
  nickname: string;
  gender: "male" | "female" | "other";
  age: number | null;
  interests: string[];
  bio: string;
};

const STORAGE_KEY_USER = "demo-dating-user";
const STORAGE_KEY_PROFILE = "demo-dating-profile";
const STORAGE_KEY_SESSION = "demo-dating-session";

export function register(payload: RegisterPayload): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!payload.password || payload.password.length < 6) {
        reject(new Error("密码至少 6 位"));
        return;
      }
      const identifier = payload.mode === "phone" ? payload.phone : payload.email;
      if (!identifier) {
        reject(new Error("缺少手机号或邮箱"));
        return;
      }

      const user = { identifier, password: payload.password };
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
      localStorage.setItem(
        STORAGE_KEY_PROFILE,
        JSON.stringify({
          nickname: "新用户",
          gender: "other",
          age: null,
          interests: [],
          bio: ""
        } satisfies Profile)
      );
      localStorage.setItem(STORAGE_KEY_SESSION, identifier);
      resolve();
    }, 400);
  });
}

export function login(payload: LoginPayload): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const stored = localStorage.getItem(STORAGE_KEY_USER);
      if (!stored) {
        reject(new Error("账号不存在，请先注册"));
        return;
      }
      const user = JSON.parse(stored) as { identifier: string; password: string };
      if (user.identifier !== payload.identifier || user.password !== payload.password) {
        reject(new Error("账号或密码错误"));
        return;
      }
      localStorage.setItem(STORAGE_KEY_SESSION, user.identifier);
      resolve();
    }, 350);
  });
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEY_SESSION);
}

export function getCurrentProfile(): Profile | null {
  const raw = localStorage.getItem(STORAGE_KEY_PROFILE);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Profile;
  } catch {
    return null;
  }
}

export function updateProfile(partial: Partial<Profile>): Promise<Profile> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const existing = getCurrentProfile();
      if (!existing) {
        reject(new Error("尚未找到资料，请先注册或登录"));
        return;
      }
      const merged: Profile = {
        ...existing,
        ...partial
      };
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(merged));
      resolve(merged);
    }, 400);
  });
}

export function isLoggedIn(): boolean {
  return !!localStorage.getItem(STORAGE_KEY_SESSION);
}


