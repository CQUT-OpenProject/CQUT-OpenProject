<template>
  <div class="do-dont" :class="type">
    <div class="do-dont__header">
      <span class="do-dont__badge">{{ badgeLabel }}</span>
      <span class="do-dont__title">{{ title }}</span>
    </div>
    <div class="do-dont__content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useData } from "vitepress";

const props = defineProps<{
  type: "do" | "dont";
  title: string;
}>();

const { lang } = useData();
const badgeLabel = computed(() =>
  lang.value.startsWith("en")
    ? props.type === "do"
      ? "✓ Do"
      : "✕ Don't"
    : props.type === "do"
      ? "✓ 推荐"
      : "✕ 禁止",
);
</script>

<style scoped>
.do-dont {
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  overflow: hidden;
  margin-block: 1rem;
  background: var(--vp-c-bg-elv);
}
.do-dont.do {
  border-top: 4px solid #1e714f;
}
.do-dont.dont {
  border-top: 4px solid #e60012;
}
.do-dont__header {
  padding: 10px 14px;
  background: var(--vp-c-bg-soft);
  display: flex;
  align-items: center;
  gap: 10px;
}
.do-dont__badge {
  font-weight: 700;
  font-size: 0.85rem;
}
.do .do-dont__badge {
  color: #1e714f;
}
.dont .do-dont__badge {
  color: #e60012;
}
.do-dont__title {
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.do-dont__content {
  padding: 14px;
  font-size: 0.95rem;
  color: var(--vp-c-text-2);
}
</style>
