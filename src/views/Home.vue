<template>
  <section class="card">
    <header class="card-header">
      <h2 class="card-title">遇见同频的人</h2>
      <p class="card-subtitle">先完成注册和资料填写，让系统更懂你。</p>
    </header>
    <div class="actions">
      <button class="btn primary" @click="$router.push('/register')">手机 / 邮箱注册</button>
      <button class="btn ghost" @click="$router.push('/login')">已有账号？去登录</button>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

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

.btn:active {
  transform: translateY(1px) scale(0.99);
  box-shadow: none;
}
</style>


