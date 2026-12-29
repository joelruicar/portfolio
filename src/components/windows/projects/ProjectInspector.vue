<script setup lang="ts">
import type { ProjectItem } from '../../../content/projects'
import gitIcon from '../../../assets/git.ico'

defineProps<{
  project: ProjectItem
  projectIcon: string
  projectImage: string | null
  fallbackIcon: string
  labels: {
    liveDemo: string
    githubRepo: string
    localBadge: string
  }
}>()
</script>

<template>
  <section class="projects-inspector-pane">
    <div class="inspector-header">
      <div class="inspector-title-row">
        <img
          :src="projectIcon || fallbackIcon"
          alt=""
          class="inspector-title-icon"
        />
        <h3 class="inspector-title">{{ project.title }}</h3>
      </div>
      <div class="inspector-category">{{ project.category }}</div>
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
        <img :src="fallbackIcon" alt="" class="generic-icon" />
        <span>Vista previa del proyecto</span>
      </div>
    </div>

    <div class="inspector-body">
      <p class="inspector-desc">{{ project.fullDesc }}</p>
      <div class="inspector-highlights">
        <div class="highlights-heading">
          Aspectos destacados y arquitectura:
        </div>
        <ul class="highlights-list">
          <li v-for="(highlight, index) in project.highlights" :key="index">
            {{ highlight }}
          </li>
        </ul>
      </div>
      <div class="inspector-tech-section">
        <span class="tech-label">Stack tecnológico:</span>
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
