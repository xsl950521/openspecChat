import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import Home from "./views/Home.vue";
import Login from "./views/Login.vue";
import Register from "./views/Register.vue";
import Profile from "./views/Profile.vue";
import Nearby from "./views/Nearby.vue";
import Chat from "./views/Chat.vue";
import ChatDetail from "./views/ChatDetail.vue";
import UserDetail from "./views/UserDetail.vue";
import Feed from "./views/Feed.vue";

const routes: RouteRecordRaw[] = [
  { path: "/", redirect: "/nearby" },
  { path: "/home", name: "home", component: Home },
  { path: "/nearby", name: "nearby", component: Nearby },
  { path: "/user/:userId", name: "userDetail", component: UserDetail },
  { path: "/chat", name: "chat", component: Chat },
  { path: "/chat/:conversationId", name: "chatDetail", component: ChatDetail },
  { path: "/feed", name: "feed", component: Feed },
  { path: "/login", name: "login", component: Login },
  { path: "/register", name: "register", component: Register },
  { path: "/profile", name: "profile", component: Profile }
];

export const router = createRouter({
  history: createWebHistory(),
  routes
});


