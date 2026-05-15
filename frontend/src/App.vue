<template>
  <div id="app">
    <header class="app-header">
      <h1>📋 任务管理系统</h1>
      <nav class="app-nav">
        <router-link to="/" class="nav-link">首页</router-link>
        <router-link to="/tasks" class="nav-link">任务列表</router-link>
        <router-link to="/tasks/new" class="nav-link">新建任务</router-link>
      </nav>
    </header>

    <main class="app-content">
      <router-view />
    </main>

    <footer class="app-footer">
      <p>任务管理系统 © 2026</p>
    </footer>
  </div>
</template>

<script setup>
</script>

<style scoped>
.app-header {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.app-header h1 {
  font-size: 24px;
  color: #2d3436;
}

.app-nav {
  display: flex;
  gap: 10px;
}

.nav-link {
  padding: 8px 16px;
  background: #f1f2f6;
  border-radius: 8px;
  text-decoration: none;
  color: #636e72;
  font-weight: 500;
  transition: all 0.2s;
}

.nav-link:hover,
.nav-link.router-link-active {
  background: #667eea;
  color: white;
}

.app-content {
  min-height: 400px;
}

.app-footer {
  text-align: center;
  color: white;
  padding: 15px;
  margin-top: 20px;
}
</style>
