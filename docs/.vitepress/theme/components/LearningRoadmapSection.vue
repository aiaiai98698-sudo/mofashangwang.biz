<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { LEARNING_ROADMAP } from '../../data/site-meta';

const STORAGE_KEY = 'mn_learning_progress_v1';
const completedIds = ref<string[]>([]);

const totalLessons = computed(() =>
  LEARNING_ROADMAP.reduce((sum, lvl) => sum + lvl.lessons.length, 0)
);

const progressPct = computed(() =>
  totalLessons.value ? Math.round((completedIds.value.length / totalLessons.value) * 100) : 0
);

function isDone(id: string) {
  return completedIds.value.includes(id);
}

function toggleLesson(id: string) {
  if (isDone(id)) {
    completedIds.value = completedIds.value.filter(x => x !== id);
  } else {
    completedIds.value = [...completedIds.value, id];
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds.value));
  } catch {}
}

onMounted(() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) completedIds.value = parsed;
    }
  } catch {}
});
</script>

<template>
  <section class="mn-section mn-section-alt">
    <div class="mn-container">
      <div class="mn-section-header">
        <div>
          <div class="mn-eyebrow">LEARNING ROADMAP · 三阶段学习路线</div>
          <h2 class="mn-section-title">从零基础入门到专业网络选型</h2>
          <p class="mn-section-sub">
            按阶段勾选已完成主题，进度保存在本地浏览器（无需注册账号）。
          </p>
        </div>
        <div class="mn-progress-box">
          <div class="mn-progress-meta">
            <span>学习进度</span>
            <strong class="mn-num">{{ completedIds.length }} / {{ totalLessons }} ({{ progressPct }}%)</strong>
          </div>
          <div class="mn-progress-track">
            <div class="mn-progress-fill" :style="{ width: `${progressPct}%` }"></div>
          </div>
        </div>
      </div>

      <div class="mn-roadmap-grid">
        <div v-for="stage in LEARNING_ROADMAP" :key="stage.id" class="mn-card mn-stage-card">
          <div class="mn-stage-top">
            <span class="mn-stage-pill" :style="{ background: stage.accent }">{{ stage.level }}</span>
            <span class="mn-stage-time">{{ stage.estimatedTime }}</span>
          </div>
          <h3 class="mn-stage-title">{{ stage.title }}</h3>
          <p class="mn-stage-desc">{{ stage.summary }}</p>
          <ul class="mn-lesson-list">
            <li v-for="lesson in stage.lessons" :key="lesson.id">
              <button
                type="button"
                class="mn-check-btn"
                :class="{ done: isDone(lesson.id) }"
                :aria-label="`标记完成：${lesson.title}`"
                @click="toggleLesson(lesson.id)"
              >
                <span v-if="isDone(lesson.id)">✓</span>
              </button>
              <a :href="lesson.link" :class="{ 'mn-done-link': isDone(lesson.id) }">
                {{ lesson.title }}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mn-progress-box {
  min-width: 240px;
  padding: 12px 16px;
  background: var(--mn-surface);
  border: 1px solid var(--mn-border);
  border-radius: 12px;
}
.mn-progress-meta {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 8px;
  color: var(--mn-text-muted);
}
.mn-progress-meta strong {
  color: var(--mn-primary);
}
.mn-progress-track {
  height: 7px;
  border-radius: 999px;
  background: var(--mn-border);
  overflow: hidden;
}
.mn-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4f46e5, #0891b2, #059669);
  transition: width 0.25s ease;
}
.mn-roadmap-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}
.mn-stage-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.mn-stage-pill {
  color: #fff;
  font-size: 11px;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: 999px;
  letter-spacing: 0.05em;
}
.mn-stage-time {
  font-size: 12px;
  color: var(--mn-text-muted);
}
.mn-stage-title {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 700;
  color: var(--mn-text);
}
.mn-stage-desc {
  margin: 0 0 16px;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--mn-text-muted);
}
.mn-lesson-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mn-lesson-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13.5px;
  line-height: 1.45;
}
.mn-check-btn {
  flex: 0 0 20px;
  width: 20px;
  height: 20px;
  border-radius: 6px;
  border: 1.5px solid var(--mn-border);
  background: var(--mn-bg);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin-top: 1px;
}
.mn-check-btn.done {
  background: #059669;
  border-color: #059669;
}
.mn-lesson-list a {
  color: var(--mn-text);
  text-decoration: none;
}
.mn-lesson-list a:hover {
  color: var(--mn-primary);
  text-decoration: underline;
}
.mn-done-link {
  color: var(--mn-text-muted) !important;
  text-decoration: line-through !important;
}
@media (max-width: 960px) {
  .mn-roadmap-grid {
    grid-template-columns: 1fr;
  }
}
</style>
