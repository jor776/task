<template>
  <div class="home">
    <h2>欢迎使用任务管理系统</h2>
    <p>这是一个完整的任务管理解决方案</p>

    <div class="features">
      <div class="feature">
        <div class="feature-icon">✅</div>
        <h3>任务管理</h3>
        <p>创建、编辑、删除任务</p>
      </div>

      <div class="feature">
        <div class="feature-icon">📅</div>
        <h3>日期管理</h3>
        <p>设置截止日期和提醒</p>
      </div>

      <div class="feature">
        <div class="feature-icon">🏷️</div>
        <h3>分类标签</h3>
        <p>分类管理和标签系统</p>
      </div>

      <div class="feature">
        <div class="feature-icon">⚡</div>
        <h3>高效管理</h3>
        <p>快速筛选和搜索任务</p>
      </div>
    </div>

    <div class="quick-actions">
      <h3>快捷操作</h3>
      <div class="action-buttons">
        <router-link to="/tasks" class="btn btn-primary">
          查看所有任务
        </router-link>
        <router-link to="/tasks/new" class="btn btn-success">
          创建新任务
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home {
  text-align: center;
  padding: 40px 20px;
}

.home h2 {
  font-size: 32px;
  color: #2d3436;
  margin-bottom: 10px;
}

.home p {
  color: #636e72;
  font-size: 18px;
  margin-bottom: 40px;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.feature {
  background: white;
  padding: 30px 20px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 40px;
  margin-bottom: 15px;
}

.feature h3 {
  font-size: 18px;
  color: #2d3436;
  margin-bottom: 10px;
}

.feature p {
  color: #636e72;
  font-size: 14px;
}

.quick-actions {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.quick-actions h3 {
  color: #2d3436;
  margin-bottom: 20px;
}

.action-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
}
</style>
