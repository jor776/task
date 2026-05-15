import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 注意：移除了响应拦截器，让每个方法自己处理响应

export const taskApi = {
  getAllTasks() {
    return api.get('/tasks').then(res => res.data)
  },

  getTaskById(id) {
    return api.get(`/tasks/${id}`).then(res => res.data)
  },

  createTask(data) {
    return api.post('/tasks', data).then(res => res.data)
  },

  updateTask(id, data) {
    return api.put(`/tasks/${id}`, data).then(res => res.data)
  },

  updateTaskStatus(id, status) {
    return api.patch(`/tasks/${id}/status`, null, { params: { status } }).then(res => res.data)
  },

  deleteTask(id) {
    return api.delete(`/tasks/${id}`)
  },

  getTasksByStatus(status) {
    return api.get(`/tasks/status/${status}`).then(res => res.data)
  },

  getTasksByPriority(priority) {
    return api.get(`/tasks/priority/${priority}`).then(res => res.data)
  },

  getTasksByCategory(category) {
    return api.get(`/tasks/category/${category}`).then(res => res.data)
  },

  getTasksByDateRange(start, end) {
    return api.get('/tasks/date-range', { params: { start, end } }).then(res => res.data)
  },

  searchTasks(params) {
    return api.get('/tasks/search', { params }).then(res => res.data)
  }
}
