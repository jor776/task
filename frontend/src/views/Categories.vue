<template>
  <div class="categories-page">
    <div class="page-header">
      <h2>分类管理</h2>
      <button class="btn btn-primary" @click="goToNewCategory">
        + 新建分类
      </button>
    </div>

    <div v-if="loading" class="loading">
      <p>加载中...</p>
    </div>

    <div v-else-if="error" class="error">
      <p>{{ error }}</p>
      <button class="btn btn-secondary" @click="fetchCategories">重试</button>
    </div>

    <div v-else-if="categories.length === 0" class="empty">
      <p>暂无分类，点击上方按钮创建一个</p>
    </div>

    <div v-else class="categories-grid">
      <div v-for="category in categories" :key="category.id" class="category-card">
        <div class="category-color" :style="{ background: category.color }"></div>
        <h3>{{ category.name }}</h3>
        <div class="category-meta">
          <span class="meta-created">创建于: {{ formatDate(category.createdAt) }}</span>
        </div>
        <div class="category-actions">
          <router-link :to="`/categories/${category.id}/edit`" class="btn btn-sm btn-secondary">
            编辑
          </router-link>
          <button class="btn btn-sm btn-danger" @click="deleteCategory(category.id)">
            删除
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCategoryStore } from '../store/categoryStore.js'

const router = useRouter()
const categoryStore = useCategoryStore()

const loading = ref(false)
const error = ref(null)

const categories = ref([])

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('zh-CN')
}

const fetchCategories = async () => {
  loading.value = true
  error.value = null
  try {
    categories.value = await categoryStore.fetchAllCategories()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

const goToNewCategory = () => {
  router.push('/categories/new')
}

const deleteCategory = async (id) => {
  if (confirm('确定要删除此分类吗？此操作不可恢复！')) {
    try {
      await categoryStore.deleteCategory(id)
      await fetchCategories()
    } catch (error) {
      console.error('删除失败:', error)
      alert('删除失败，请重试')
    }
  }
}

onMounted(() => {
  fetchCategories()
})
</script>

<style scoped>
.categories-page {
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

.loading, .error, .empty {
  text-align: center;
  padding: 40px;
  color: #636e72;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.category-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  position: relative;
}

.category-color {
  width: 100%;
  height: 60px;
  border-radius: 8px;
  margin-bottom: 15px;
}

.category-card h3 {
  font-size: 20px;
  color: #2d3436;
  margin-bottom: 10px;
}

.category-meta {
  font-size: 12px;
  color: #636e72;
  margin-bottom: 15px;
}

.category-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}
</style>
