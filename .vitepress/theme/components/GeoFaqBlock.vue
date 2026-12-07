<script setup lang="ts">
import faqList from '../../../src/data/faq.json'
</script>

<template>
  <div class="tz-faq-list">
    <details v-for="(item, idx) in faqList" :key="idx" class="tz-faq-item" :open="idx === 0">
      <summary class="tz-faq-q">{{ item.q }}</summary>
      <p class="tz-faq-a">{{ item.a }}</p>
    </details>
  </div>
</template>

<style scoped>
.tz-faq-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  margin: 1rem 0;
}
.tz-faq-item {
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
  padding: 0.85rem 1rem;
}
.tz-faq-q {
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  color: var(--vp-c-text-1);
}
.tz-faq-a {
  margin: 0.6rem 0 0 0;
  font-size: 0.88rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}
</style>
