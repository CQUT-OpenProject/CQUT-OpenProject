<template>
  <div class="logo-showcase" :class="bg">
    <img :src="withBase(src)" :alt="alt" class="logo-showcase__img" />
    <span class="logo-showcase__caption" v-if="caption">{{ caption }}</span>
  </div>
</template>

<script setup lang="ts">
import { withBase } from "vitepress";

defineProps<{
  src: string;
  alt: string;
  bg?: "light" | "dark" | "grid";
  caption?: string;
}>();
</script>

<style scoped>
.logo-showcase {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  margin-block: 1rem;
  background: var(--vp-c-bg-elv);
}
.logo-showcase.light {
  background: #ffffff;
}
.logo-showcase.dark {
  background: #0b1f33;
}
.logo-showcase__img {
  max-height: 120px;
  width: auto;
}
.logo-showcase__caption {
  margin-top: 12px;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}
</style>
