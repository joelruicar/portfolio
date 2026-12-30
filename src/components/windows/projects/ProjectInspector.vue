<script setup lang="ts">
import type { ProjectItem } from '../../../content/projects'
import gitIcon from '../../../assets/git.ico'

defineProps<{
  project: ProjectItem
  projectImage: string | null
  labels: {
    liveDemo: string
    githubRepo: string
    localBadge: string
    highlights: string
    techStack: string
  }
}>()
</script>

<template>
  <section class="projects-inspector-pane">
    <div class="inspector-header">
      <h3 class="inspector-title">{{ project.title }}</h3>
    </div>

    <div class="inspector-preview-box">
      <div v-if="projectImage" class="image-preview-wrapper">
        <img
          :src="projectImage"
          :alt="project.title"
          class="project-preview-img"
        />
      </div>
      <div v-else class="generic-placeholder">
        <span>Vista previa del proyecto</span>
      </div>
    </div>

    <div class="inspector-body">
      <p class="inspector-desc">{{ project.fullDesc }}</p>
      <div class="inspector-highlights">
        <div class="highlights-heading">{{ labels.highlights }}</div>
        <ul class="highlights-list">
          <li v-for="(highlight, index) in project.highlights" :key="index">
            {{ highlight }}
          </li>
        </ul>
      </div>
      <div class="inspector-tech-section">
        <span class="tech-label">{{ labels.techStack }}</span>
        <div class="tech-chips-list">
          <span
            v-for="technology in project.tech"
            :key="technology"
            class="tech-chip"
          >
            {{ technology }}
          </span>
        </div>
      </div>
      <div class="inspector-actions-bar">
        <a
          v-if="project.liveUrl && project.liveUrl !== '#'"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="retro-btn retro-btn--primary"
        >
          {{ labels.liveDemo }}
        </a>
        <span
          v-else-if="project.id === 'portfolio'"
          class="retro-btn retro-btn--disabled"
        >
          ★ {{ project.title }}
        </span>
        <span
          v-else-if="project.isLocalOnly"
          class="retro-btn retro-btn--local"
        >
          💻 {{ labels.localBadge }}
        </span>
        <a
          :href="project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="retro-btn"
        >
          <img :src="gitIcon" alt="" class="btn-git-icon" />
          {{ labels.githubRepo }}
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-inspector-pane {
  box-sizing: border-box;
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  padding: 12px 16px;
  background: #f7f7f7;
  color: #1a1a1a;
  font-family: 'MS Sans Serif', Tahoma, 'Segoe UI', Arial, sans-serif;
  font-size: 12px;
  line-height: 1.5;
  user-select: text;
}

.inspector-header {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 8px;
  border-bottom: 1px solid #c0c0c0;
}

.inspector-title {
  margin: 0;
  color: #000080;
  font-size: 15px;
  font-weight: bold;
}

.inspector-preview-box {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex: 0 0 auto;
  height: clamp(200px, 32vh, 300px);
  min-width: 0;
  min-height: 200px;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 0;
}

.image-preview-wrapper {
  display: flex;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.project-preview-img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  object-position: center;
}

.inspector-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.inspector-desc {
  margin: 0;
  padding-bottom: 8px;
  border-bottom: 1px dashed #c0c0c0;
  color: #222;
  font-size: 12px;
  line-height: 1.55;
}

.inspector-highlights {
  padding-left: 10px;
  border-left: 2px solid #000080;
}

.highlights-heading {
  margin-bottom: 4px;
  color: #000080;
  font-size: 12px;
  font-weight: bold;
}

.highlights-list {
  margin: 0;
  padding-left: 18px;
  color: #333;
  font-size: 12px;
  line-height: 1.55;
}

.highlights-list li {
  list-style-type: square;
}

.inspector-tech-section {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.tech-label {
  color: #404040;
  font-size: 11px;
  font-weight: bold;
  text-transform: uppercase;
}

.tech-chips-list {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.tech-chip {
  padding: 1px 6px;
  border: 1px solid;
  border-color: #808080 #fff #fff #808080;
  background: #ececec;
  color: #000080;
  font-family: 'Courier New', monospace;
  font-size: 11px;
  font-weight: bold;
}

.inspector-actions-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding-top: 6px;
  border-top: 1px dashed #d0d0d0;
}

.retro-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 12px;
  border: 2px solid;
  border-color: #fff #404040 #404040 #fff;
  background: #c0c0c0;
  box-shadow: 1px 1px 0 #000;
  color: #000;
  font-family: inherit;
  font-size: 12px;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
}

.retro-btn:active {
  border-color: #404040 #fff #fff #404040;
  box-shadow: none;
  transform: translate(1px, 1px);
}

.retro-btn--primary {
  border-color: #6386ea #000038 #000038 #6386ea;
  background: #000080;
  color: #fff;
  font-weight: bold;
}

.retro-btn--primary:hover {
  background: #0010a0;
  color: #fff;
}

.retro-btn--disabled {
  border-color: #808080;
  background: #e0e0e0;
  box-shadow: none;
  color: #555;
  cursor: default;
}

.retro-btn--local {
  border-color: #6ee7b7 #047857 #047857 #6ee7b7;
  background: #eef7ee;
  color: #065f46;
  font-weight: 600;
}

.btn-git-icon {
  width: 14px;
  height: 14px;
  image-rendering: pixelated;
}

.generic-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #777;
  font-size: 12px;
}

@media (max-width: 699px) {
  .projects-inspector-pane {
    padding: 8px 10px;
  }

  .inspector-preview-box {
    height: clamp(250px, 34vh, 300px);
    min-height: 250px;
  }

  .inspector-actions-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .inspector-actions-bar .retro-btn {
    justify-content: center;
  }
}
</style>
