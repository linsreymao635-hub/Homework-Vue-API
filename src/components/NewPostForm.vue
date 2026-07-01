<template>
  <div class="card shadow-sm">
    <div class="card-body">
      <h6 class="card-title">New Post</h6>

      <div class="mb-2">
        <input
          v-model="title"
          type="text"
          class="form-control"
          placeholder="Title"
        />
      </div>
      <div class="mb-2">
        <textarea
          v-model="body"
          class="form-control"
          rows="3"
          placeholder="Body"
        ></textarea>
      </div>

      <button
        class="btn btn-primary w-100"
        :disabled="!title || !body || submitting"
        @click="submit"
      >
        {{ submitting ? 'Posting...' : 'Post' }}
      </button>

      <div v-if="error" class="text-danger small mt-2">{{ error }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUsersStore } from '../stores/useUsersStore'

const props = defineProps({
  userId: { type: [String, Number], required: true }
})

const store = useUsersStore()
const title = ref('')
const body = ref('')
const submitting = ref(false)
const error = ref(null)

async function submit() {
  submitting.value = true
  error.value = null
  try {
    await store.createPost({
      title: title.value,
      body: body.value,
      userId: props.userId
    })
    title.value = ''
    body.value = ''
  } catch (err) {
    error.value = err.message
  } finally {
    submitting.value = false
  }
}
</script>
