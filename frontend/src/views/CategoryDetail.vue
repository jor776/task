<template>
  <div class="category-detail">
    <button class="btn btn-secondary btn-back" @click="goBack">
      ← 返回
    </button>

    <div v-if="loading" class="loading">
      <p>加载中...</p>
    </div>

    <div v-else-if="error" class="error">
      <p>{{ error }}</p>
      <button class="btn btn-secondary" @click="fetchCategory">重试</button>
    </div>

    <div v-else-if="category" class="category-detail-content">
      <div class="detail-header">
        <div class="color-indicator" :style="{ background: category.color }"></div>
        <div>
          <h2>{{ category.name }}</h2>
          <p class="meta-created">创建于: {{ formatDate(category.createdAt) }}</p>
        </div>
      </div>

      <div class="detail-actions">
        <router-link :to="`/categories/${category.id}/edit`" class="btn btn-primary">
          编辑
        </router-link>

        <button class="btn btn-danger" @click="deleteCategory">
          删除
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useCategoryStore } from '../store/categoryStore.js'

const router = useRouter()
const route = useRoute()
const categoryStore = useCategoryStore()

const loading = ref(false)
const error = ref(null)
const category = ref(null)

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('zh-CN')
}

const fetchCategory = async () => {
  loading.value = true
  error.value = null
  try {
    const categories = await categoryStore.fetchAllCategories()
    category.value = categories.find(c => c.id === route.params.id)
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

const deleteCategory = async () => {
  if (confirm('确定要删除此分类吗？此操作不可恢复！')) {
    try {
      await categoryStore.deleteCategory(route.params.id)
      router.push('/categories')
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
  fetchCategory()
})
</script>

<style scoped>
.category-detail {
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
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 15px;
}

.color-indicator {
  width: 100px;
  height: 100px;
  border-radius: 12px;
  flex-shrink: 0;
}

.detail-header h2 {
  font-size: 32px;
  color: #2d3436;
  margin: 0;
}

.meta-created {
  color: #636e72;
  font-size: 14px;
  margin-top: 5px;
}

.detail-actions {
  display: flex;
  gap: 10px;
}
</style>
