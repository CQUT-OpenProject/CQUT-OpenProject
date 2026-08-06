<template>
  <div class="color-swatch" :class="{ 'is-dark-text': dark }">
    <div class="color-swatch__preview" :style="{ backgroundColor: value }">
      <span class="color-swatch__value">{{ value }}</span>
    </div>
    <div class="color-swatch__info">
      <strong class="color-swatch__name">{{ name }}</strong>
      <p class="color-swatch__usage">{{ usage }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  name: string;
  value: string;
  usage: string;
  dark?: boolean;
}>();
</script>

<style scoped>
.color-swatch {
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-bg-elv);
}
.color-swatch__preview {
  height: 90px;
  padding: 12px;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
}
.color-swatch__value {
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
  font-weight: 600;
  color: #ffffff;
  background: #0b1f33;
  padding: 2px 8px;
  border-radius: 4px;
}
.color-swatch__info {
  padding: 12px 14px;
}
.color-swatch__name {
  display: block;
  font-size: 1rem;
  color: var(--vp-c-text-1);
}
.color-swatch__usage {
  margin: 4px 0 0 0;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}
</style>
