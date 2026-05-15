<template>
  <div class="category-form">
    <h2>{{ isEdit ? '编辑分类' : '新建分类' }}</h2>

    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="name">名称 *</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          class="input"
          placeholder="输入分类名称"
          required
        />
      </div>

      <div class="form-group">
        <label for="color">颜色</label>
        <input
          id="color"
          v-model="form.color"
          type="color"
          class="input"
          style="height: 50px"
        />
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
import { useCategoryStore } from '../store/categoryStore.js'

const router = useRouter()
const route = useRoute()
const categoryStore = useCategoryStore()

const isEdit = route.params.id
const loading = ref(false)

const form = reactive({
  name: '',
  color: '#6c5ce7'
})

onMounted(async () => {
  if (isEdit) {
    const categories = await categoryStore.fetchAllCategories()
    const category = categories.find(c => c.id === route.params.id)
    if (category) {
      Object.assign(form, {
        name: category.name,
        color: category.color
      })
    }
  }
})

const handleSubmit = async () => {
  loading.value = true
  try {
    if (isEdit) {
      await categoryStore.updateCategory(route.params.id, form)
    } else {
      await categoryStore.createCategory(form)
    }
    router.push('/categories')
  } catch (error) {
    console.error('提交失败:', error)
    alert('提交失败，请重试')
  } finally {
    loading.value = false
  }
}

const goBack = () => {
  router.push('/categories')
}
</script>

<style scoped>
.category-form {
  max-width: 600px;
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

.form-actions {
  display: flex;
  gap: 15px;
  margin-top: 30px;
}

.form-actions button {
  flex: 1;
}
</style>
