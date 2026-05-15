<template>
  <div class="task-form">
    <h2>{{ isEdit ? '编辑任务' : '新建任务' }}</h2>

    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="title">标题 *</label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          class="input"
          placeholder="输入任务标题"
          required
        />
      </div>

      <div class="form-group">
        <label for="description">描述</label>
        <textarea
          id="description"
          v-model="form.description"
          class="input"
          rows="4"
          placeholder="输入任务描述"
        />
      </div>

      <div class="form-group">
        <label for="category">分类</label>
        <select id="category" v-model="form.category" class="input">
          <option value="">选择分类</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.name">
            {{ cat.name }}
          </option>
        </select>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="priority">优先级</label>
          <select id="priority" v-model="form.priority" class="input">
            <option value="LOW">低</option>
            <option value="MEDIUM">中</option>
            <option value="HIGH">高</option>
            <option value="URGENT">紧急</option>
          </select>
        </div>

        <div class="form-group">
          <label for="dueDate">截止日期 *</label>
          <input
            id="dueDate"
            v-model="form.dueDate"
            type="date"
            class="input"
            required
          />
        </div>
      </div>

      <div class="form-actions">
        <button type="button" class="btn btn-secondary" @click="goBack">
          取消
        </button>
        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? '提交中...' : isEdit ? '更新' : '创建' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useTaskStore } from '../store/taskStore.js'
import { useCategoryStore } from '../store/categoryStore.js'

const router = useRouter()
const route = useRoute()
const taskStore = useTaskStore()
const categoryStore = useCategoryStore()

const isEdit = route.params.id
const loading = ref(false)

const form = reactive({
  title: '',
  description: '',
  category: '',
  priority: 'MEDIUM',
  dueDate: '',
  tagIds: []
})

const categories = ref([])

onMounted(async () => {
  await categoryStore.fetchAllCategories()
  categories.value = categoryStore.categories

  if (isEdit) {
    await taskStore.fetchTaskById(route.params.id)
    Object.assign(form, {
      title: taskStore.currentTask.title,
      description: taskStore.currentTask.description,
      category: taskStore.currentTask.category,
      priority: taskStore.currentTask.priority,
      dueDate: taskStore.currentTask.dueDate
    })
  }
})

const handleSubmit = async () => {
  loading.value = true
  try {
    console.log('提交的表单数据:', JSON.stringify(form, null, 2))
    if (isEdit) {
      console.log('更新任务，ID:', route.params.id)
      await taskStore.updateTask(route.params.id, form)
    } else {
      console.log('创建新任务')
      const newTask = await taskStore.createTask(form)
      console.log('任务已创建:', newTask)
    }
    console.log('准备跳转到任务列表')
    router.push('/tasks')
    console.log('跳转完成')
  } catch (error) {
    console.error('提交失败:', error)
    console.error('错误详情:', error.response)
    alert('提交失败: ' + (error.response?.data || error.message))
  } finally {
    loading.value = false
    console.log('loading设置为false')
  }
}

const goBack = () => {
  router.push('/tasks')
}
</script>

<style scoped>
.task-form {
  max-width: 800px;
  margin: 0 auto;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #2d3436;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-actions {
  display: flex;
  gap: 15px;
  margin-top: 30px;
}

.form-actions button {
  flex: 1;
}
</style>
