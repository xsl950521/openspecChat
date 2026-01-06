<template>
  <section class="card">
    <header class="card-header">
      <h2 class="card-title">注册新账号</h2>
      <p class="card-subtitle">支持手机号或邮箱注册，先完成这一步再去完善资料。</p>
    </header>
    <form class="form" @submit.prevent="onSubmit">
      <div>
        <div class="field-label">注册方式</div>
        <div class="pill-row">
          <button
            type="button"
            class="btn-pill"
            :class="{ active: mode === 'phone' }"
            @click="mode = 'phone'"
          >
            手机号
          </button>
          <button
            type="button"
            class="btn-pill"
            :class="{ active: mode === 'email' }"
            @click="mode = 'email'"
          >
            邮箱
          </button>
        </div>
      </div>

      <div v-if="mode === 'phone'">
        <div class="field-label">手机号</div>
        <input v-model="phone" class="input" type="tel" placeholder="请输入常用手机号" />
        <p v-if="errors.phone" class="error-message">{{ errors.phone }}</p>
      </div>

      <div v-else>
        <div class="field-label">邮箱</div>
        <input v-model="email" class="input" type="email" placeholder="请输入常用邮箱" />
        <p v-if="errors.email" class="error-message">{{ errors.email }}</p>
      </div>

      <div>
        <div class="field-label">密码</div>
        <input
          v-model="password"
          class="input"
          type="password"
          autocomplete="new-password"
          placeholder="至少 6 位字母或数字"
        />
        <p v-if="errors.password" class="error-message">{{ errors.password }}</p>
      </div>

      <div>
        <div class="field-label">验证码（占位）</div>
        <input class="input" placeholder="验证码交互可后续接入真实服务" disabled />
      </div>

      <p v-if="submitError" class="error-message">{{ submitError }}</p>

      <div class="actions">
        <button class="btn primary" type="submit" :disabled="submitting">
          {{ submitting ? "注册中…" : "完成注册" }}
        </button>
        <button class="btn ghost" type="button" @click="$router.push('/login')">
          已有账号？直接登录
        </button>
        <div class="link-row">
          <span>返回</span>
          <span class="link" @click="$router.push('/')">首页</span>
        </div>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { register } from "../api/mockAuth";

const router = useRouter();

const mode = ref<"phone" | "email">("phone");
const phone = ref("");
const email = ref("");
const password = ref("");
const submitting = ref(false);
const submitError = ref("");

const errors = reactive<{ phone?: string; email?: string; password?: string }>({});

function validate() {
  errors.phone = "";
  errors.email = "";
  errors.password = "";
  let ok = true;

  if (mode.value === "phone") {
    if (!phone.value.trim()) {
      errors.phone = "请输入手机号";
      ok = false;
    }
  } else {
    if (!email.value.trim()) {
      errors.email = "请输入邮箱";
      ok = false;
    } else if (!email.value.includes("@")) {
      errors.email = "邮箱格式不正确";
      ok = false;
    }
  }

  if (!password.value || password.value.length < 6) {
    errors.password = "密码至少 6 位";
    ok = false;
  }

  return ok;
}

async function onSubmit() {
  submitError.value = "";
  if (!validate()) return;

  submitting.value = true;
  try {
    await register({
      mode: mode.value,
      phone: mode.value === "phone" ? phone.value.trim() : undefined,
      email: mode.value === "email" ? email.value.trim() : undefined,
      password: password.value
    });
    router.push("/nearby");
  } catch (e: any) {
    submitError.value = e?.message || "注册失败，请稍后重试";
  } finally {
    submitting.value = false;
  }
}
</script>

<style scoped>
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


