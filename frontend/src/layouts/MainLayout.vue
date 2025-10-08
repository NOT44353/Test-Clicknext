<template>
  <div class="main-layout">
    <div class="content">
      <router-view />
    </div>
    
    <nav class="bottom-nav">
      <router-link 
        to="/home" 
        class="nav-item"
        :class="{ active: $route.name === 'HomePage' }"
      >
        <div class="nav-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
          </svg>
        </div>
        <span class="nav-label">Home</span>
      </router-link>
      
      <router-link 
        to="/home/reward" 
        class="nav-item"
        :class="{ active: $route.name === 'Reward' }"
      >
        <div class="nav-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </div>
        <span class="nav-label">Reward</span>
      </router-link>
      
      <router-link 
        to="/home/profile" 
        class="nav-item"
        :class="{ active: $route.name === 'Profile' }"
      >
        <div class="nav-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </div>
        <span class="nav-label">Profile</span>
      </router-link>
    </nav>
  </div>
</template>

<script>
import { onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'

export default {
  name: 'MainLayout',
  setup() {
    const authStore = useAuthStore()
    
    onMounted(() => {
      authStore.initializeAuth()
    })
    
    return {}
  }
}
</script>

<style lang="scss" scoped>
@import '../assets/styles/main.scss';

.main-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: $background-color;
}

.content {
  flex: 1;
  padding-bottom: 80px; // Space for bottom navigation
}

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: $white;
  border-top: 1px solid $border-color;
  display: flex;
  justify-content: space-around;
  padding: 8px 0;
  z-index: 1000;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
  
  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 8px 12px;
    text-decoration: none;
    color: $text-light;
    transition: all 0.3s ease;
    border-radius: 8px;
    min-width: 60px;
    
    &:hover {
      color: $primary-color;
      background-color: rgba(79, 70, 229, 0.1);
    }
    
    &.active {
      color: $primary-color;
      background-color: rgba(79, 70, 229, 0.1);
    }
    
    .nav-icon {
      width: 24px;
      height: 24px;
      margin-bottom: 4px;
      
      svg {
        width: 100%;
        height: 100%;
      }
    }
    
    .nav-label {
      font-size: 12px;
      font-weight: 500;
    }
  }
}

@media (max-width: 480px) {
  .bottom-nav {
    .nav-item {
      padding: 6px 8px;
      min-width: 50px;
      
      .nav-icon {
        width: 20px;
        height: 20px;
      }
      
      .nav-label {
        font-size: 11px;
      }
    }
  }
}
</style>
