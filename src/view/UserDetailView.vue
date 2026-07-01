<template>
  <div class="container py-4">
    <router-link to="/users" class="btn btn-outline-secondary btn-sm mb-3">
      ← Back to Users
    </router-link>

    <div v-if="store.loading" class="text-muted">Loading...</div>
    <div v-if="store.error" class="alert alert-danger">{{ store.error }}</div>

    <div v-if="store.currentUser">
      <div class="card mb-4 shadow-sm">
        <div class="card-body">
          <h3 class="card-title">{{ store.currentUser.name }}</h3>
          <h6 class="card-subtitle mb-2 text-muted">
            @{{ store.currentUser.username }}
          </h6>
          <p class="mb-1">{{ store.currentUser.email }}</p>
          <p class="mb-1">{{ store.currentUser.phone }}</p>
          <p class="mb-1">{{ store.currentUser.website }}</p>
          <p class="text-muted mb-0">{{ store.currentUser.company?.name }}</p>
        </div>
      </div>

      <!-- Tabs -->
      <ul class="nav nav-pills mb-3">
        <li class="nav-item">
          <button
            class="nav-link"
            :class="{ active: tab === 'posts' }"
            @click="tab = 'posts'"
          >
            Posts ({{ store.userPosts.length }})
          </button>
        </li>
        <li class="nav-item">
          <button
            class="nav-link"
            :class="{ active: tab === 'todos' }"
            @click="tab = 'todos'"
          >
            Todos ({{ store.completedTodosCount }}/{{ store.userTodos.length }} done)
          </button>
        </li>
      </ul>

      <div v-if="tab === 'posts'">
        <NewPostForm :user-id="userId" class="mb-4" />

        <div v-for="post in store.userPosts" :key="post.id" class="card mb-3">
          <div class="card-body">
            <h6 class="card-title text-capitalize">{{ post.title }}</h6>
            <p class="card-text mb-0">{{ post.body }}</p>
          </div>
        </div>
      </div>

      <div v-if="tab === 'todos'">
        <ul class="list-group">
          <li
            v-for="todo in store.userTodos"
            :key="todo.id"
            class="list-group-item d-flex justify-content-between align-items-center"
          >
            <span :class="{ 'text-decoration-line-through text-muted': todo.completed }">
              {{ todo.title }}
            </span>
            <button
              class="badge border-0"
              :class="todo.completed ? 'bg-success' : 'bg-secondary'"
              :disabled="updatingTodo === todo.id"
              @click="toggleTodo(todo)"
            >
              {{ updatingTodo === todo.id ? 'Updating...' : (todo.completed ? 'Done' : 'Pending') }}
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<!-- eslint-disable vue/require-script-tag-lang -->
<!-- eslint-disable @typescript-eslint/no-explicit-any -->
<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useUsersStore } from '../stores/useUsersStore'
import NewPostForm from '../components/NewPostForm.vue'

const route = useRoute()
const store = useUsersStore()
const tab = ref('posts')
const updatingTodo = ref(null)

const userId = computed(() => route.params.id)

function load() {
  store.fetchUser(userId.value)
}

async function toggleTodo(todo) {
  updatingTodo.value = todo.id
  const newCompletedStatus = !todo.completed

  // Update local state immediately for better UX
  const index = store.userTodos.findIndex(t => t.id === todo.id)
  if (index !== -1) {
    store.userTodos[index] = {
      ...store.userTodos[index],
      completed: newCompletedStatus
    }
  }

  try {
    // Sync with API (JSONPlaceholder doesn't actually persist, but we call it anyway)
    await store.updateTodo(todo.id, newCompletedStatus)
  } catch (err) {
    // Revert on error
    if (index !== -1) {
      store.userTodos[index] = {
        ...store.userTodos[index],
        completed: todo.completed
      }
    }
    console.error('Failed to update todo:', err)
  } finally {
    updatingTodo.value = null
  }
}

onMounted(load)
watch(userId, load)
</script>
