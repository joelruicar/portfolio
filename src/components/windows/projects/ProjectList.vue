<script setup lang="ts">
import type { ProjectItem } from '../../../content/projects'

defineProps<{
  projects: ProjectItem[]
  selectedProjectId: string
  projectIcons: Record<string, string>
  fallbackIcon: string
}>()

const emit = defineEmits<{
  select: [id: string]
  open: [project: ProjectItem]
}>()
</script>

<template>
  <section class="projects-file-pane">
    <div class="icons-grid">
      <button
        v-for="project in projects"
        :key="project.id"
        class="project-item-card"
        :class="{
          'project-item-card--selected': selectedProjectId === project.id,
        }"
        type="button"
        @click="emit('select', project.id)"
        @dblclick="emit('open', project)"
        @keydown.enter="emit('open', project)"
      >
        <div class="item-icon-wrapper">
          <img
            :src="projectIcons[project.id] || fallbackIcon"
            :alt="project.title"
            class="item-icon-img"
          />
        </div>
        <div class="item-label-text">{{ project.title }}</div>
      </button>
    </div>
  </section>
</template>

<style scoped>
.projects-file-pane,
.icons-grid,
.project-item-card,
.item-icon-wrapper,
.item-label-text {
  box-sizing: border-box;
}

.projects-file-pane {
  min-width: 180px;
  overflow-y: auto;
  border-right: 2px solid;
  border-color: #808080 #fff #fff #808080;
  background: #fff;
}

.icons-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
  gap: 4px;
  padding: 8px;
}

.project-item-card {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  color: inherit;
  background: #fafafa;
  border: 1px solid #e0e0e0;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.project-item-card--selected {
  color: #fff;
  background: #000080;
  border: 1px dotted #fff;
}

.item-icon-wrapper {
  display: flex;
  width: 36px;
  height: 36px;
  flex: 0 0 36px;
  align-items: center;
  justify-content: center;
}

.item-icon-img {
  width: 32px;
  height: 32px;
  object-fit: contain;
  image-rendering: pixelated;
}
</style>
