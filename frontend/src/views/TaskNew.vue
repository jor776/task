<template>
  <div class="task-new">
    <h2>新建任务</h2>
    <TaskForm :is-edit="false" />
  </div>
</template>

<script setup>
import TaskForm from '../components/TaskForm.vue'
</script>

<style scoped>
.task-new h2 {
  color: #2d3436;
  margin-bottom: 20px;
  font-size: 28px;
}
</style>
