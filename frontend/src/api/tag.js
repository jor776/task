import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000
})

api.interceptors.response.use(
  response => response.data,
  error => {
    console.error('API Error:', error)
    throw error
  }
)

export const tagApi = {
  getAllTags() {
    return api.get('/tags')
  },

  getTagById(id) {
    return api.get(`/tags/${id}`)
  },

  createTag(data) {
    return api.post('/tags', data)
  },

  updateTag(id, data) {
    return api.put(`/tags/${id}`, data)
  },

  deleteTag(id) {
    return api.delete(`/tags/${id}`)
  }
}
