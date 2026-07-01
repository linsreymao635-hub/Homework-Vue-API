import { defineStore } from 'pinia'
import UserService from '../services/UserService'

export const useUsersStore = defineStore('users', {
  state: () => ({
    users: [],
    currentUser: null,
    userPosts: [],
    userTodos: [],
    searchResults: [],
    loading: false,
    error: null
  }),

  getters: {
    completedTodosCount: (state) =>
      state.userTodos.filter(todo => todo.completed).length
  },

  actions: {
    async fetchAll() {
      this.loading = true
      this.error = null
      try {
        const res = await UserService.getAll()
        this.users = res.data
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    // loads user profile + posts + todos in parallel
    async fetchUser(id) {
      this.loading = true
      this.error = null
      try {
        const [userRes, postsRes, todosRes] = await Promise.all([
          UserService.getById(id),
          UserService.getPosts(id),
          UserService.getTodos(id)
        ])
        this.currentUser = userRes.data
        this.userPosts = postsRes.data
        this.userTodos = todosRes.data
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    async createPost(post) {
      const res = await UserService.create(post)
      // prepend new post to the list
      this.userPosts.unshift(res.data)
      return res.data
    },

    async search(query) {
      if (!query) {
        this.searchResults = []
        return
      }
      const res = await UserService.getAll({ name_like: query })
      this.searchResults = res.data
    },

    clearSearch() {
      this.searchResults = []
    },

    async updateTodo(todoId, completed) {
      try {
        const res = await UserService.update(todoId, { completed })
        const index = this.userTodos.findIndex(t => t.id === todoId)
        if (index !== -1) {
          // Merge the response with existing todo data to preserve all fields
          this.userTodos[index] = {
            ...this.userTodos[index],
            ...res.data,
            completed
          }
        }
        return res.data
      } catch (err) {
        this.error = err.message
        throw err
      }
    }
  }
})
