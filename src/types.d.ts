declare module '../stores/useUsersStore' {
  import { StoreDefinition } from 'pinia'
  export const useUsersStore: StoreDefinition<'users', {
    users: any[]
    currentUser: any
    userPosts: any[]
    userTodos: any[]
    searchResults: any[]
    loading: boolean
    error: string | null
  }, {
    completedTodosCount: (state: any) => number
  }, {
    fetchAll: () => Promise<void>
    fetchUser: (id: number | string) => Promise<void>
    createPost: (post: any) => Promise<any>
    search: (query: string) => Promise<void>
    clearSearch: () => void
    updateTodo: (todoId: number, completed: boolean) => Promise<any>
  }>
}

declare module '../components/NewPostForm.vue' {
  import { DefineComponent } from 'vue'
  const NewPostForm: DefineComponent<{
    userId: [string, number]
  }>
  export default NewPostForm
}
