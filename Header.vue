<template>
  <header class="header">
    <div class="header-content">
      <div class="app-title">
        <h1>Countries App</h1>
      </div>
      <div v-if="isLoggedIn" class="user-info">
        <span class="username">{{ currentUser }}</span>
        <button @click="handleLogout" class="logout-button">
          Logout
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
defineProps({
  isLoggedIn: {
    type: Boolean,
    default: false,
  },
  currentUser: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['logout']);

const handleLogout = () => {
  emit('logout');
};
</script>

<style scoped>
.header {
  background-color: #667eea;
  color: white;
  padding: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.app-title h1 {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.username {
  font-weight: 500;
}

.logout-button {
  padding: 8px 16px;
  background-color: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.3s;
}

.logout-button:hover {
  background-color: #c0392b;
}
</style>
