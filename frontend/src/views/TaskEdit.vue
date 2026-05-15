<template>
  <div class="task-edit">
    <h2>编辑任务</h2>
    <TaskForm :is-edit="true" :task-id="taskId" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TaskForm from '../components/TaskForm.vue'

const route = useRoute()
const taskId = computed(() => route.params.id)
</script>

<style scoped>
.task-edit h2 {
  color: #2d3436;
  margin-bottom: 20px;
  font-size: 28px;
}
</style>
