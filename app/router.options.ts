import type { RouterConfig } from "@nuxt/schema";

export default {
  // https://router.vuejs.org/api/interfaces/routeroptions#routes
  routes: (_routes) => [
    ..._routes,
    {
      name: "not-a-page",
      path: "/not-a-page",
      component: () => import("~/views/notAPage.vue"),
    },
  ],
} satisfies RouterConfig;
