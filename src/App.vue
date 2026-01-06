<template>
  <div class="app-root">
    <header class="app-header">
      <h1 class="logo" @click="$router.push('/nearby')">蓝色交友</h1>
    </header>
    <main class="app-main">
      <transition name="fade-slide" mode="out-in">
        <router-view />
      </transition>
    </main>
    <BottomNav v-if="showBottomNav" />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import BottomNav from "./components/BottomNav.vue";

const route = useRoute();

const showBottomNav = computed(() => {
  const name = route.name as string;
  return ["nearby", "chat", "feed", "profile"].includes(name) && name !== "chatDetail" && name !== "userDetail";
});
</script>


