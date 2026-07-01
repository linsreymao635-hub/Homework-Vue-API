<template>
  <div class="container py-4">
    <h1 class="mb-4">Users</h1>

    <!-- Stretch: search bar -->
    <div class="input-group mb-4">
      <input
        v-model="query"
        @input="onSearch"
        type="text"
        class="form-control"
        placeholder="Search users by name..."
      />
      <button v-if="query" class="btn btn-outline-secondary" @click="onClear">
        Clear
      </button>
    </div>

    <div v-if="store.loading" class="text-muted">Loading...</div>
    <div v-if="store.error" class="alert alert-danger">{{ store.error }}</div>

    <div class="row g-3">
      <div
        v-for="user in displayedUsers"
        :key="user.id"
        class="col-12 col-md-6 col-lg-4"
      >
        <div
          class="card h-100 shadow-sm user-card"
          role="button"
          @click="goToUser(user.id)"
        >
          <div class="card-body">
            <h5 class="card-title">{{ user.name }}</h5>
            <h6 class="card-subtitle mb-2 text-muted">@{{ user.username }}</h6>
            <p class="card-text mb-1">{{ user.email }}</p>
            <p class="card-text text-muted small">{{ user.company?.name }}</p>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!store.loading && displayedUsers.length === 0" class="text-muted">
      No users found.
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUsersStore } from '../stores/useUsersStore'

const store = useUsersStore()
const router = useRouter()
const query = ref('')

let debounceTimer = null

function onSearch() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    store.search(query.value)
  }, 300)
}

function onClear() {
  query.value = ''
  store.clearSearch()
}

const displayedUsers = computed(() =>
  query.value ? store.searchResults : store.users
)

function goToUser(id) {
  router.push(`/users/${id}`)
}

onMounted(() => {
  store.fetchAll()
})
</script>

<style scoped>
.user-card {
  transition: all 0.2s ease-in-out;
}

.user-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
}
</style>
