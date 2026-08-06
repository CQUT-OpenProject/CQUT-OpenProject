<template>
  <div class="download-card">
    <div class="download-card__preview" :class="`download-card__preview--${bg}`">
      <img
        v-if="!isJson"
        :src="withBase(href)"
        :alt="title"
        class="download-card__img"
        loading="lazy"
        decoding="async"
      />
      <pre v-else class="download-card__json">{{ jsonPreview }}</pre>
    </div>
    <div class="download-card__details">
      <strong class="download-card__title">{{ title }}</strong>
      <p class="download-card__desc">{{ description }}</p>
      <div class="download-card__meta">
        <span class="download-card__format">{{ format }}</span>
        <span class="download-card__size" v-if="size">{{ size }}</span>
      </div>
      <a :href="withBase(href)" class="download-card__link" download>{{ downloadLabel }}</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useData, withBase } from "vitepress";

const { lang } = useData();
const downloadLabel = computed(() => (lang.value.startsWith("en") ? "Download" : "下载"));

const props = withDefaults(
  defineProps<{
    title: string;
    description: string;
    format: string;
    size?: string;
    href: string;
    bg?: "light" | "dark";
  }>(),
  { bg: "light" },
);

const isJson = computed(() => props.format.toLowerCase() === "json");
const jsonPreview = ref("");

onMounted(async () => {
  if (!isJson.value) return;
  try {
    const res = await fetch(withBase(props.href));
    const text = await res.text();
    jsonPreview.value = text.length > 500 ? `${text.slice(0, 500)}…` : text;
  } catch {
    jsonPreview.value = "…";
  }
});
</script>

<style scoped>
.download-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-elv);
  margin-block: 1rem;
}

.download-card__preview {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  min-height: 120px;
  border-bottom: 1px solid var(--vp-c-border);
}

.download-card__preview--light {
  background-color: #eaf1f8;
  background-image:
    linear-gradient(45deg, #dbe6f0 25%, transparent 25%, transparent 75%, #dbe6f0 75%),
    linear-gradient(45deg, #dbe6f0 25%, transparent 25%, transparent 75%, #dbe6f0 75%);
  background-size: 16px 16px;
  background-position:
    0 0,
    8px 8px;
}

.download-card__preview--dark {
  background: #0b1f33;
}

.download-card__img {
  max-height: 84px;
  max-width: 100%;
  width: auto;
  height: auto;
}

.download-card__json {
  margin: 0;
  max-height: 168px;
  overflow: hidden;
  font-family: var(--vp-font-family-mono);
  font-size: 0.7rem;
  line-height: 1.6;
  color: #0b1f33;
  white-space: pre-wrap;
  word-break: break-all;
}

.download-card__details {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
}

.download-card__title {
  display: block;
  font-size: 1rem;
  color: var(--vp-c-text-1);
}

.download-card__desc {
  margin: 2px 0 6px 0;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.download-card__meta {
  display: flex;
  gap: 8px;
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
}

.download-card__format {
  text-transform: uppercase;
  font-weight: 600;
}

.download-card__link {
  display: block;
  margin-top: auto;
  padding: 8px 14px;
  border-radius: 6px;
  background: var(--vp-c-brand-1);
  color: #ffffff !important;
  font-size: 0.85rem;
  font-weight: 600;
  text-align: center;
  text-decoration: none !important;
}
.download-card__link:hover {
  background: var(--vp-c-brand-2);
}
</style>
