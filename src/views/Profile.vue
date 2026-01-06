<template>
  <section class="card">
    <header class="card-header">
      <h2 class="card-title">个人资料</h2>
      <p class="card-subtitle">补充一些信息，让匹配更懂你。</p>
    </header>
    <form class="form" @submit.prevent="onSave">
      <div>
        <div class="field-label">头像（占位）</div>
        <div class="avatar-row">
          <div class="avatar-circle">
            <span>{{ initials }}</span>
          </div>
          <button class="avatar-btn" type="button">未来可在此上传头像</button>
        </div>
      </div>

      <div>
        <div class="field-label">昵称</div>
        <input v-model="form.nickname" class="input" type="text" placeholder="起一个好听的称呼" />
        <p v-if="errors.nickname" class="error-message">{{ errors.nickname }}</p>
      </div>

      <div>
        <div class="field-label">性别</div>
        <div class="pill-row">
          <button
            v-for="g in genders"
            :key="g.value"
            type="button"
            class="btn-pill"
            :class="{ active: form.gender === g.value }"
            @click="form.gender = g.value"
          >
            {{ g.label }}
          </button>
        </div>
      </div>

      <div>
        <div class="field-label">年龄</div>
        <input
          v-model.number="form.age"
          class="input"
          type="number"
          min="18"
          max="99"
          placeholder="请输入年龄（18-99）"
        />
        <p v-if="errors.age" class="error-message">{{ errors.age }}</p>
      </div>

      <div>
        <div class="field-label">兴趣标签（最多 6 个）</div>
        <div class="tag-input-row">
          <input
            v-model="interestInput"
            class="input"
            type="text"
            placeholder="输入兴趣后回车添加，如：露营、电影"
            @keyup.enter.prevent="addInterest"
          />
        </div>
        <div class="pill-row" style="margin-top: 6px">
          <span
            v-for="tag in form.interests"
            :key="tag"
            class="tag"
            @click="removeInterest(tag)"
          >
            {{ tag }}
            <span class="tag-remove">×</span>
          </span>
        </div>
        <p v-if="errors.interests" class="error-message">{{ errors.interests }}</p>
      </div>

      <div>
        <div class="field-label">自我介绍</div>
        <textarea
          v-model="form.bio"
          class="textarea"
          placeholder="简单介绍自己和期待的关系，例如爱好、城市、作息等。"
        />
        <p v-if="errors.bio" class="error-message">{{ errors.bio }}</p>
      </div>

      <p v-if="submitError" class="error-message">{{ submitError }}</p>
      <p v-if="submitSuccess" style="color: #4ade80; font-size: 13px; margin-top: 4px">
        已保存，你可以随时再来修改。
      </p>

      <div class="actions">
        <button class="btn primary" type="submit" :disabled="saving">
          {{ saving ? "保存中…" : "保存资料" }}
        </button>
        <button class="btn ghost" type="button" @click="onLogout">退出登录</button>
        <div class="link-row">
          <span>返回</span>
          <span class="link" @click="$router.push('/')">首页</span>
        </div>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { getCurrentProfile, isLoggedIn, updateProfile, logout } from "../api/mockAuth";

const router = useRouter();

type FormState = {
  nickname: string;
  gender: "male" | "female" | "other";
  age: number | null;
  interests: string[];
  bio: string;
};

const defaultForm: FormState = {
  nickname: "新用户",
  gender: "other",
  age: null,
  interests: [],
  bio: ""
};

const form = reactive<FormState>({ ...defaultForm });
const interestInput = ref("");
const saving = ref(false);
const submitError = ref("");
const submitSuccess = ref(false);

const errors = reactive<{
  nickname?: string;
  age?: string;
  interests?: string;
  bio?: string;
}>({});

const genders = [
  { value: "male", label: "男" },
  { value: "female", label: "女" },
  { value: "other", label: "保密" }
] as const;

const initials = computed(() => {
  if (!form.nickname) return "你";
  return form.nickname.charAt(0);
});

onMounted(() => {
  if (!isLoggedIn()) {
    router.replace("/login");
    return;
  }
  const existing = getCurrentProfile();
  if (existing) {
    Object.assign(form, existing);
  }
});

function addInterest() {
  const value = interestInput.value.trim();
  if (!value) return;
  if (form.interests.includes(value)) {
    interestInput.value = "";
    return;
  }
  if (form.interests.length >= 6) {
    errors.interests = "最多只能添加 6 个兴趣标签";
    return;
  }
  errors.interests = "";
  form.interests.push(value);
  interestInput.value = "";
}

function removeInterest(tag: string) {
  form.interests = form.interests.filter((t) => t !== tag);
}

function validate() {
  errors.nickname = "";
  errors.age = "";
  errors.interests = "";
  errors.bio = "";
  let ok = true;

  if (!form.nickname.trim()) {
    errors.nickname = "请输入昵称";
    ok = false;
  } else if (form.nickname.length > 20) {
    errors.nickname = "昵称不超过 20 个字符";
    ok = false;
  }

  if (form.age != null) {
    if (form.age < 18 || form.age > 99) {
      errors.age = "年龄需在 18-99 之间";
      ok = false;
    }
  }

  if (form.interests.length > 6) {
    errors.interests = "最多只能添加 6 个兴趣标签";
    ok = false;
  }

  if (form.bio.length > 200) {
    errors.bio = "自我介绍不超过 200 字";
    ok = false;
  }

  return ok;
}

async function onSave() {
  submitError.value = "";
  submitSuccess.value = false;
  if (!validate()) return;
  saving.value = true;
  try {
    const updated = await updateProfile({ ...form });
    Object.assign(form, updated);
    submitSuccess.value = true;
  } catch (e: any) {
    submitError.value = e?.message || "保存失败，请稍后重试";
  } finally {
    saving.value = false;
  }
}

function onLogout() {
  logout();
  router.replace("/login");
}
</script>

<style scoped>
.avatar-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar-circle {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: radial-gradient(circle at top, #38bdf8, #1d4ed8);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #eff6ff;
  font-weight: 600;
  box-shadow: 0 14px 30px rgba(37, 99, 235, 0.7);
}

.avatar-btn {
  border-radius: 999px;
  border: 1px dashed rgba(148, 163, 184, 0.7);
  padding: 6px 12px;
  font-size: 12px;
  background: transparent;
  color: #cbd5f5;
}

.btn {
  width: 100%;
  border-radius: 999px;
  border: none;
  padding: 11px 14px;
  font-size: 15px;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.16s ease, background 0.16s ease,
    color 0.16s ease;
}

.btn.primary {
  background: linear-gradient(135deg, #2563eb, #38bdf8);
  color: #f9fafb;
  box-shadow: 0 14px 30px rgba(37, 99, 235, 0.55);
}

.btn.ghost {
  background: transparent;
  color: #bfdbfe;
  border: 1px solid rgba(148, 163, 184, 0.55);
}

.btn:disabled {
  opacity: 0.7;
  cursor: default;
}

.btn:active:not(:disabled) {
  transform: translateY(1px) scale(0.99);
  box-shadow: none;
}

.btn-pill {
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.6);
  padding: 6px 12px;
  font-size: 13px;
  background: transparent;
  color: #e5e7eb;
  cursor: pointer;
  transition: all 0.16s ease;
}

.btn-pill.active {
  background: linear-gradient(135deg, #2563eb, #38bdf8);
  color: #f9fafb;
  box-shadow: 0 10px 18px rgba(37, 99, 235, 0.45);
}
</style>


