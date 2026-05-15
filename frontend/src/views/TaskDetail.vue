<template>
  <div class="task-detail">
    <button class="btn btn-secondary btn-back" @click="goBack">
      ← 返回
    </button>

    <div v-if="loading" class="loading">
      <p>加载中...</p>
    </div>

    <div v-else-if="error" class="error">
      <p>{{ error }}</p>
      <button class="btn btn-secondary" @click="fetchTask">重试</button>
    </div>

    <div v-else-if="task" class="task-detail-content">
      <div class="detail-header">
        <h2>{{ task.title }}</h2>
        <span class="status-badge status-completed">
          {{ task.status }}
        </span>
      </div>

      <div class="detail-meta">
        <div class="meta-item">
          <span class="meta-label">优先级:</span>
          <span class="meta-value">{{ task.priority }}</span>
        </div>

        <div v-if="task.category" class="meta-item">
          <span class="meta-label">分类:</span>
          <span class="meta-value">{{ task.category }}</span>
        </div>

        <div class="meta-item">
          <span class="meta-label">截止日期:</span>
          <span class="meta-value">{{ formatDate(task.dueDate) }}</span>
        </div>

        <div v-if="task.completedAt" class="meta-item">
          <span class="meta-label">完成时间:</span>
          <span class="meta-value">{{ formatDate(task.completedAt) }}</span>
        </div>
      </div>

      <div v-if="task.description" class="detail-description">
        <h3>描述</h3>
        <p>{{ task.description }}</p>
      </div>

      <div v-if="task.tags && task.tags.length" class="detail-tags">
        <h3>标签</h3>
        <div class="tags">
          <span v-for="tag in task.tags" :key="tag.id" class="tag">
            #{{ tag.name }}
          </span>
        </div>
      </div>

      <div class="detail-actions">
        <router-link :to="`/tasks/${task.id}/edit`" class="btn btn-primary">
          编辑
        </router-link>

        <button
          v-if="task.status !== 'COMPLETED'"
          class="btn btn-success"
          @click="markAsCompleted"
        >
          ✓ 标记为完成
        </button>

        <button
          v-if="task.status === 'COMPLETED'"
          class="btn btn-danger"
          @click="markAsIncomplete"
        >
          ✗ 标记为未完成
        </button>

        <button class="btn btn-secondary" @click="deleteTask">
          删除
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useTaskStore } from '../store/taskStore.js'

const router = useRouter()
const route = useRoute()
const taskStore = useTaskStore()

const loading = ref(false)
const error = ref(null)
const task = ref(null)

const formatDate = (date) => {
  return new Date(date).toLocaleString('zh-CN')
}

const fetchTask = async () => {
  loading.value = true
  error.value = null
  try {
    task.value = await taskStore.fetchTaskById(route.params.id)
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

const markAsCompleted = async () => {
  if (confirm('确定要将此任务标记为完成吗？')) {
    try {
      await taskStore.updateTaskStatus(route.params.id, 'COMPLETED')
      await fetchTask()
    } catch (error) {
      console.error('更新失败:', error)
      alert('更新失败，请重试')
    }
  }
}

const markAsIncomplete = async () => {
  if (confirm('确定要将此任务标记为未完成吗？')) {
    try {
      await taskStore.updateTaskStatus(route.params.id, 'PENDING')
      await fetchTask()
    } catch (error) {
      console.error('更新失败:', error)
      alert('更新失败，请重试')
    }
  }
}

const deleteTask = async () => {
  if (confirm('确定要删除此任务吗？此操作不可恢复！')) {
    try {
      await taskStore.deleteTask(route.params.id)
      router.push('/tasks')
    } catch (error) {
      console.error('删除失败:', error)
      alert('删除失败，请重试')
    }
  }
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  fetchTask()
})
</script>

<style scoped>
.task-detail {
  padding: 20px;
}

.btn-back {
  margin-bottom: 20px;
}

.loading, .error {
  text-align: center;
  padding: 40px;
  color: #636e72;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 15px;
}

.detail-header h2 {
  font-size: 32px;
  color: #2d3436;
  margin: 0;
}

.detail-meta {
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
}

.meta-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #f1f2f6;
}

.meta-item:last-child {
  border-bottom: none;
}

.meta-label {
  color: #636e72;
}

.meta-value {
  color: #2d3436;
  font-weight: 500;
}

.detail-description {
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
}

.detail-description h3 {
  color: #2d3436;
  margin-bottom: 10px;
}

.detail-description p {
  color: #636e72;
  line-height: 1.6;
}

.detail-tags h3 {
  color: #2d3436;
  margin-bottom: 10px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tag {
  background: #f1f2f6;
  color: #636e72;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 14px;
}

.detail-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>
