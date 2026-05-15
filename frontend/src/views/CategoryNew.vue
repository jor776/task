<template>
  <div class="category-new">
    <h2>新建分类</h2>
    <CategoryForm :is-edit="false" />
  </div>
</template>

<script setup>
import CategoryForm from '../components/CategoryForm.vue'
</script>

<style scoped>
.category-new h2 {
  color: #2d3436;
  margin-bottom: 20px;
  font-size: 28px;
}
</style>
