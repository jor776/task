<template>
  <div class="tasks-page">
    <div class="page-header">
      <h2>任务列表</h2>
      <div class="page-actions">
        <button class="btn btn-primary" @click="goToNewTask">
          + 新建任务
        </button>
      </div>
    </div>

    <div v-if="loading" class="loading">
      <p>加载中...</p>
    </div>

    <div v-else-if="error" class="error">
      <p>{{ error }}</p>
      <button class="btn btn-secondary" @click="fetchTasks">重试</button>
    </div>

    <div v-else-if="tasks.length === 0" class="empty">
      <p>暂无任务，点击上方按钮创建一个</p>
    </div>

    <div v-else class="task-list">
      <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTaskStore } from '../store/taskStore.js'
import TaskCard from '../components/TaskCard.vue'

const router = useRouter()
const taskStore = useTaskStore()

const loading = ref(false)
const error = ref(null)

const tasks = ref([])

const fetchTasks = async () => {
  loading.value = true
  error.value = null
  try {
    console.log('Tasks页面：准备获取任务列表')
    const data = await taskStore.fetchAllTasks()
    console.log('Tasks页面：获取到的数据:', data)
    tasks.value = data
    console.log('Tasks页面：tasks数组已更新，长度:', tasks.value.length)
  } catch (err) {
    console.error('Tasks页面：获取失败:', err)
    error.value = err.message
  } finally {
    loading.value = false
  }
}

const goToNewTask = () => {
  router.push('/tasks/new')
}

onMounted(() => {
  console.log('Tasks页面：onMounted触发')
  fetchTasks()
})
</script>

<style scoped>
.tasks-page {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 15px;
}

.page-header h2 {
  font-size: 28px;
  color: #2d3436;
}

.page-actions {
  display: flex;
  gap: 10px;
}

.loading, .error, .empty {
  text-align: center;
  padding: 40px;
  color: #636e72;
  font-size: 16px;
}

.task-list {
  display: grid;
  gap: 15px;
}
</style>
