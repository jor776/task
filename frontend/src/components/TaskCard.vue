<template>
  <div class="task-card" :class="`priority-${task.priority.toLowerCase()}`">
    <div class="task-header">
      <h3 class="task-title">{{ task.title }}</h3>
      <div class="header-right">
        <span class="priority-badge" :class="`priority-${task.priority.toLowerCase()}`">
          {{ task.priority }}
        </span>
        <span class="status-badge" :class="`status-${task.status.toLowerCase()}`">
          {{ task.status }}
        </span>
      </div>
    </div>

    <p class="task-description">{{ task.description || '无描述' }}</p>

    <div class="task-meta">
      <span v-if="task.category" class="task-category">
        📁 {{ task.category }}
      </span>
      <span v-if="task.dueDate" class="task-date">
        📅 {{ formatDate(task.dueDate) }}
      </span>
    </div>

    <div v-if="task.tags && task.tags.length" class="task-tags">
      <span v-for="tag in task.tags" :key="tag.id" class="tag">
        #{{ tag.name }}
      </span>
    </div>

    <div class="task-actions">
      <button class="btn btn-sm btn-secondary" @click="goToDetail">
        查看
      </button>
      <button class="btn btn-sm btn-primary" @click="goToDetail">
        编辑
      </button>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('zh-CN')
}

const goToDetail = () => {
  router.push(`/tasks/${props.task.id}`)
}

const editTask = () => {
  router.push(`/tasks/${props.task.id}/edit`)
}
</script>

<style scoped>
.task-card {
  border-left: 4px solid #6c5ce7;
}

.task-card.priority-urgent {
  border-left-color: #ff6b6b;
}

.task-card.priority-high {
  border-left-color: #ffa502;
}

.task-card.priority-medium {
  border-left-color: #2ed573;
}

.task-card.priority-low {
  border-left-color: #747d8c;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}

.header-right {
  display: flex;
  gap: 8px;
  align-items: center;
}

.task-title {
  font-size: 18px;
  font-weight: 600;
  color: #2d3436;
}

.priority-badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
}

.priority-urgent {
  background: #ffecec;
  color: #ff6b6b;
}

.priority-high {
  background: #fff5e6;
  color: #ffa502;
}

.priority-medium {
  background: #e6fffa;
  color: #2ed573;
}

.priority-low {
  background: #f1f2f6;
  color: #747d8c;
}

.status-badge {
  white-space: nowrap;
}

.task-description {
  color: #636e72;
  font-size: 14px;
  margin-bottom: 10px;
  min-height: 20px;
}

.task-meta {
  display: flex;
  gap: 15px;
  margin-bottom: 10px;
  font-size: 12px;
  color: #636e72;
}

.task-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 15px;
}

.tag {
  background: #f1f2f6;
  color: #636e72;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.task-actions {
  display: flex;
  gap: 10px;
}
</style>
