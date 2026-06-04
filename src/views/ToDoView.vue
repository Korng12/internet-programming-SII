<template>
  <div class="todo-view">
    <h1>ToDo List</h1>
    
    <div v-if="todoStore.error" class="error-message">
      ❌ {{ todoStore.error }}
    </div>
    
    <div class="input-group">
      <input v-model="title" placeholder="New ToDo" :disabled="todoStore.loading" />
      <button @click="onAdd" :disabled="todoStore.loading">
        {{ todoStore.loading ? 'Loading...' : 'Add' }}
      </button>
    </div>
    
    <div v-if="todoStore.loading && todoStore.todos.length === 0" class="loading">
      Loading todos...
    </div>
    
    <div v-if="!todoStore.loading && todoStore.todos.length === 0" class="no-todos">
      No todos yet. Create one to get started!
    </div>
    
    <ul v-if="todoStore.todos.length > 0">
      <li v-for="todo in todoStore.todos" :key="todo.id">
        <input 
          type="checkbox" 
          :checked="todo.is_done" 
          @change="() => todoStore.toggleTodo(todo)"
          :disabled="todoStore.loading"
        />
        <span :class="{ completed: todo.is_done }">{{ todo.title }}</span>
        <button @click="() => todoStore.deleteTodo(todo.id)" :disabled="todoStore.loading">
          Delete
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { useTodoStore } from '@/stores/todo.store'

const todoStore = useTodoStore()
const title = ref('')
let stopRealtime: null | (() => void) = null

onMounted(async () => {
  // await todoStore.fetchTodos()
  // Optional realtime:
  stopRealtime = todoStore.startRealtime()
})

onBeforeUnmount(() => stopRealtime?.())

function onAdd() {
  todoStore.addTodo(title.value)
  title.value = ''
}
</script>

<style scoped>
.todo-view {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
}

.input-group {
  display: flex;
  gap: 10px;
  margin: 20px 0;
}

.input-group input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.input-group button {
  padding: 8px 16px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.input-group button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.error-message {
  padding: 12px;
  background-color: #fee;
  color: #c33;
  border: 1px solid #fcc;
  border-radius: 4px;
  margin-bottom: 16px;
}

.loading {
  text-align: center;
  color: #666;
  padding: 20px;
}

.no-todos {
  text-align: center;
  color: #999;
  padding: 20px;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background-color: #f5f5f5;
  border-radius: 4px;
  margin-bottom: 8px;
}

li input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

li span {
  flex: 1;
}

li span.completed {
  text-decoration: line-through;
  color: #999;
}

li button {
  padding: 4px 12px;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

li button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>
