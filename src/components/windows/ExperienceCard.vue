<script setup lang="ts">
import type { CvExperience } from '../../content/profile'

defineProps<{
  experience: CvExperience
}>()
</script>

<template>
  <article class="cv-card">
    <div class="cv-card__header">
      <div class="cv-card__title-group">
        <h3 class="cv-card__company">{{ experience.company }}</h3>
        <div class="cv-card__role">{{ experience.role }}</div>
      </div>
      <div class="cv-card__meta">
        <span class="cv-badge cv-badge--date">{{ experience.period }}</span>
        <span class="cv-badge cv-badge--location">{{
          experience.location
        }}</span>
      </div>
    </div>

    <ul class="cv-card__bullets">
      <li v-for="(bullet, index) in experience.bullets" :key="index">
        {{ bullet }}
      </li>
    </ul>

    <div v-if="experience.tech.length" class="cv-card__tech">
      <span class="cv-tech-label">Stack:</span>
      <div class="cv-tech-list">
        <span
          v-for="technology in experience.tech"
          :key="technology"
          class="cv-tech-chip"
        >
          {{ technology }}
        </span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.cv-card {
  background: #fbfbfb;
  border: 2px solid;
  border-color: #808080 #fff #fff #808080;
  padding: 10px 12px;
  box-shadow: 1px 1px 0 rgba(0, 0, 0, 0.15);
}

.cv-card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  border-bottom: 1px dashed #c0c0c0;
  padding-bottom: 8px;
  margin-bottom: 8px;
  flex-wrap: wrap;
}

.cv-card__title-group,
.cv-card__meta,
.cv-tech-list {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.cv-card__title-group {
  flex-direction: column;
}

.cv-card__company {
  margin: 0;
  color: #000080;
  font-size: 14px;
}

.cv-card__role {
  color: #1a1a1a;
  font-size: 13px;
  font-weight: 600;
}

.cv-badge,
.cv-tech-chip {
  display: inline-flex;
  align-items: center;
  padding: 2px 6px;
  border: 1px solid #808080;
  background: #e0e0e0;
  font-size: 11px;
}

.cv-card__bullets {
  margin: 8px 0;
  padding-left: 18px;
  font-size: 12px;
  line-height: 1.55;
}

.cv-card__tech {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
}

.cv-tech-label {
  font-weight: bold;
}
</style>
