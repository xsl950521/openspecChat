<template>
  <section class="card">
    <header class="card-header">
      <h2 class="card-title">登录</h2>
      <p class="card-subtitle">欢迎回来，输入账号和密码继续邂逅同频的人。</p>
    </header>
    <form class="form" @submit.prevent="onSubmit">
      <div>
        <div class="field-label">手机号或邮箱</div>
        <input
          v-model="identifier"
          class="input"
          type="text"
          placeholder="输入注册时使用的手机号或邮箱"
        />
        <p v-if="errors.identifier" class="error-message">{{ errors.identifier }}</p>
      </div>
      <div>
        <div class="field-label">密码</div>
        <input
          v-model="password"
          class="input"
          type="password"
          autocomplete="current-password"
          placeholder="至少 6 位"
        />
        <p v-if="errors.password" class="error-message">{{ errors.password }}</p>
      </div>
      <p v-if="submitError" class="error-message">{{ submitError }}</p>
      <div class="actions">
        <button class="btn primary" type="submit" :disabled="submitting">
          {{ submitting ? "登录中…" : "登录" }}
        </button>
        <button class="btn ghost" type="button" @click="$router.push('/register')">
          还没有账号？去注册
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
import { login } from "../api/mockAuth";

const router = useRouter();

const identifier = ref("");
const password = ref("");
const submitting = ref(false);
const submitError = ref("");

const errors = reactive<{ identifier?: string; password?: string }>({});

function validate() {
  errors.identifier = "";
  errors.password = "";
  let ok = true;
  if (!identifier.value.trim()) {
    errors.identifier = "请输入手机号或邮箱";
    ok = false;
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
    await login({ identifier: identifier.value.trim(), password: password.value });
    router.push("/nearby");
  } catch (e: any) {
    submitError.value = e?.message || "登录失败，请稍后重试";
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
</style>


