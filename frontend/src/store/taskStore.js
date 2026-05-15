import { defineStore } from 'pinia'
import { taskApi } from '@/api/task.js'

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [],
    currentTask: null,
    loading: false,
    error: null
  }),

  actions: {
    async fetchAllTasks() {
      this.loading = true
      this.error = null
      try {
        const data = await taskApi.getAllTasks()
        const serializedData = JSON.parse(JSON.stringify(data))
        this.tasks = serializedData
        return this.tasks
      } catch (err) {
        this.error = err.message || '获取任务列表失败'
        console.error('fetchAllTasks错误:', err)
        throw err
      } finally {
        this.loading = false
      }
    },

    async fetchTaskById(id) {
      this.loading = true
      this.error = null
      try {
        const task = await taskApi.getTaskById(id)
        this.$patch({ currentTask: task })
        return task
      } catch (err) {
        this.error = err.message || '获取任务详情失败'
        console.error('fetchTaskById错误:', err)
        throw err
      } finally {
        this.loading = false
      }
    },

    async createTask(taskData) {
      this.loading = true
      this.error = null
      try {
        console.log('taskStore.createTask 被调用，数据:', taskData)
        const response = await taskApi.createTask(taskData)
        console.log('API响应:', response)
        this.$patch((state) => {
          state.tasks.unshift(response)
        })
        return response
      } catch (err) {
        console.error('createTask错误:', err)
        this.error = err.response?.data?.message || err.message || '创建任务失败'
        throw err
      } finally {
        this.loading = false
      }
    },

    async updateTask(id, taskData) {
      this.loading = true
      this.error = null
      try {
        const updated = await taskApi.updateTask(id, taskData)
        this.$patch((state) => {
          const index = state.tasks.findIndex(t => t.id === id)
          if (index !== -1) {
            state.tasks[index] = updated
          }
          if (state.currentTask?.id === id) {
            state.currentTask = updated
          }
        })
        return updated
      } catch (err) {
        this.error = err.response?.data?.message || err.message || '更新任务失败'
        console.error('updateTask错误:', err)
        throw err
      } finally {
        this.loading = false
      }
    },

    async updateTaskStatus(id, status) {
      this.loading = true
      this.error = null
      try {
        const updated = await taskApi.updateTaskStatus(id, status)
        this.$patch((state) => {
          const index = state.tasks.findIndex(t => t.id === id)
          if (index !== -1) {
            state.tasks[index] = updated
          }
          if (state.currentTask?.id === id) {
            state.currentTask = updated
          }
        })
        return updated
      } catch (err) {
        this.error = err.response?.data?.message || err.message || '更新状态失败'
        console.error('updateTaskStatus错误:', err)
        throw err
      } finally {
        this.loading = false
      }
    },

    async deleteTask(id) {
      this.loading = true
      this.error = null
      try {
        await taskApi.deleteTask(id)
        this.$patch((state) => {
          state.tasks = state.tasks.filter(t => t.id !== id)
          if (state.currentTask?.id === id) {
            state.currentTask = null
          }
        })
      } catch (err) {
        this.error = err.response?.data?.message || err.message || '删除任务失败'
        console.error('deleteTask错误:', err)
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})
