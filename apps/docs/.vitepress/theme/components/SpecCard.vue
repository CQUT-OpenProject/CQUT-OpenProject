<template>
  <a class="spec-card" :href="withBase(href)">
    <strong class="spec-card__title">{{ title }}</strong>
    <span class="spec-card__desc">{{ desc }}</span>
    <span class="spec-card__arrow" aria-hidden="true">→</span>
  </a>
</template>

<script setup lang="ts">
import { withBase } from "vitepress";

defineProps<{
  title: string;
  desc: string;
  href: string;
}>();
</script>

<style scoped>
.spec-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 1.25rem 1.25rem 1.5rem;
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-elv);
  text-decoration: none !important;
  transition:
    border-color 0.2s,
    transform 0.2s;
}
.spec-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.spec-card__title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.spec-card__desc {
  flex: 1;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.spec-card__arrow {
  align-self: flex-end;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
</style>
