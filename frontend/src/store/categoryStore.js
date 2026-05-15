import { defineStore } from 'pinia'
import { categoryApi } from '@/api/category.js'

export const useCategoryStore = defineStore('category', {
  state: () => ({
    categories: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchAllCategories() {
      this.loading = true
      this.error = null
      try {
        this.categories = await categoryApi.getAllCategories()
      } catch (err) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async createCategory(categoryData) {
      this.loading = true
      this.error = null
      try {
        const newCategory = await categoryApi.createCategory(categoryData)
        this.categories.unshift(newCategory)
        return newCategory
      } catch (err) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async updateCategory(id, categoryData) {
      this.loading = true
      this.error = null
      try {
        const updated = await categoryApi.updateCategory(id, categoryData)
        const index = this.categories.findIndex(c => c.id === id)
        if (index !== -1) {
          this.categories[index] = updated
        }
        return updated
      } catch (err) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async deleteCategory(id) {
      this.loading = true
      this.error = null
      try {
        await categoryApi.deleteCategory(id)
        this.categories = this.categories.filter(c => c.id !== id)
      } catch (err) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})
