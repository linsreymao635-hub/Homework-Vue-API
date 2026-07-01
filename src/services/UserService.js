import axios from 'axios'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com'
})

export default {
  getAll(params = {}) {
    return api.get('/users', { params })
  },

  getById(id) {
    return api.get(`/users/${id}`)
  },

  getPosts(userId) {
    return api.get('/posts', { params: { userId } })
  },

  getTodos(userId) {
    return api.get('/todos', { params: { userId } })
  },

  create(post) {
    return api.post('/posts', post)
  },

  update(id, post) {
    return api.put(`/posts/${id}`, post)
  },

  remove(id) {
    return api.delete(`/posts/${id}`)
  }
}
