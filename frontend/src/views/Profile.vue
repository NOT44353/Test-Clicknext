<template>
  <div class="profile-container">
    <!-- Profile Header -->
    <div class="profile-header">
      <div class="profile-avatar">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        </svg>
      </div>
      <div class="profile-info">
        <h2>{{ user?.name || 'ผู้ใช้' }}</h2>
        <p>{{ user?.email || 'user@example.com' }}</p>
      </div>
    </div>
    
    <!-- Points Summary -->
    <div class="points-summary">
      <div class="points-card">
        <div class="points-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </div>
        <div class="points-info">
          <div class="points-value">{{ availablePoints.toLocaleString() }}</div>
          <div class="points-label">คะแนนคงเหลือ</div>
        </div>
      </div>
      
      <div class="points-stats">
        <div class="stat-item">
          <div class="stat-value">{{ totalRedeemed }}</div>
          <div class="stat-label">แลกแล้ว</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">{{ totalSpent }}</div>
          <div class="stat-label">ใช้ไปแล้ว</div>
        </div>
      </div>
    </div>
    
    <!-- Menu Items -->
    <div class="menu-section">
      <div class="menu-item" @click="goToRewards">
        <div class="menu-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </div>
        <div class="menu-content">
          <h3>สิทธิพิเศษของฉัน</h3>
          <p>ดูสิทธิพิเศษที่แลกแล้ว</p>
        </div>
        <div class="menu-arrow">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
          </svg>
        </div>
      </div>
      
      <div class="menu-item" @click="goToHistory">
        <div class="menu-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
          </svg>
        </div>
        <div class="menu-content">
          <h3>ประวัติการแลก</h3>
          <p>ดูประวัติการแลกรับสิทธิ์</p>
        </div>
        <div class="menu-arrow">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
          </svg>
        </div>
      </div>
      
      <div class="menu-item" @click="showSettings">
        <div class="menu-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/>
          </svg>
        </div>
        <div class="menu-content">
          <h3>การตั้งค่า</h3>
          <p>จัดการการตั้งค่าบัญชี</p>
        </div>
        <div class="menu-arrow">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
          </svg>
        </div>
      </div>
    </div>
    
    <!-- Logout Button -->
    <div class="logout-section">
      <button class="logout-btn" @click="handleLogout">
        <div class="logout-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.59L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
          </svg>
        </div>
        <span>ออกจากระบบ</span>
      </button>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { usePointsStore } from '../stores/points'
import { useToast } from 'vue-toastification'

export default {
  name: 'Profile',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    const pointsStore = usePointsStore()
    const toast = useToast()
    
    const user = computed(() => authStore.user)
    const availablePoints = computed(() => pointsStore.availablePoints)
    const totalRedeemed = computed(() => pointsStore.redeemedRewards.size)
    const totalSpent = computed(() => {
      // Calculate total points spent (mockup data)
      return 500
    })
    
    const goToRewards = () => {
      router.push('/home/reward')
    }
    
    const goToHistory = () => {
      toast.info('ฟีเจอร์นี้จะเปิดใช้งานในอนาคต')
    }
    
    const showSettings = () => {
      toast.info('ฟีเจอร์นี้จะเปิดใช้งานในอนาคต')
    }
    
    const handleLogout = () => {
      authStore.logout()
      toast.success('ออกจากระบบสำเร็จ')
      router.push('/login')
    }
    
    return {
      user,
      availablePoints,
      totalRedeemed,
      totalSpent,
      goToRewards,
      goToHistory,
      showSettings,
      handleLogout
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../assets/styles/main.scss';

.profile-container {
  padding: 20px 16px;
  max-width: 100%;
  min-height: 100vh;
  background: $background-color;
}

.profile-header {
  display: flex;
  align-items: center;
  background: $white;
  padding: 24px;
  border-radius: 16px;
  margin-bottom: 20px;
  box-shadow: $shadow;
  
  .profile-avatar {
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, $primary-color, #6366f1);
    border-radius: 50%;
    @include flex-center;
    color: $white;
    margin-right: 16px;
    
    svg {
      width: 30px;
      height: 30px;
    }
  }
  
  .profile-info {
    flex: 1;
    
    h2 {
      font-size: 1.3rem;
      font-weight: 600;
      color: $text-color;
      margin-bottom: 4px;
    }
    
    p {
      color: $text-light;
      font-size: 0.9rem;
    }
  }
}

.points-summary {
  margin-bottom: 24px;
  
  .points-card {
    background: linear-gradient(135deg, $secondary-color, #059669);
    color: $white;
    padding: 24px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    margin-bottom: 16px;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
    
    .points-icon {
      width: 48px;
      height: 48px;
      margin-right: 16px;
      
      svg {
        width: 100%;
        height: 100%;
      }
    }
    
    .points-info {
      flex: 1;
      
      .points-value {
        font-size: 2rem;
        font-weight: 700;
        line-height: 1;
        margin-bottom: 4px;
      }
      
      .points-label {
        font-size: 0.9rem;
        opacity: 0.9;
      }
    }
  }
  
  .points-stats {
    display: flex;
    gap: 12px;
    
    .stat-item {
      flex: 1;
      background: $white;
      padding: 16px;
      border-radius: 12px;
      text-align: center;
      box-shadow: $shadow;
      
      .stat-value {
        font-size: 1.5rem;
        font-weight: 700;
        color: $primary-color;
        margin-bottom: 4px;
      }
      
      .stat-label {
        font-size: 0.8rem;
        color: $text-light;
      }
    }
  }
}

.menu-section {
  margin-bottom: 24px;
  
  .menu-item {
    display: flex;
    align-items: center;
    background: $white;
    padding: 16px 20px;
    border-radius: 12px;
    margin-bottom: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: $shadow;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    .menu-icon {
      width: 40px;
      height: 40px;
      background: rgba(79, 70, 229, 0.1);
      border-radius: 50%;
      @include flex-center;
      margin-right: 16px;
      flex-shrink: 0;
      
      svg {
        width: 20px;
        height: 20px;
        color: $primary-color;
      }
    }
    
    .menu-content {
      flex: 1;
      
      h3 {
        font-size: 1rem;
        font-weight: 600;
        color: $text-color;
        margin-bottom: 2px;
      }
      
      p {
        font-size: 0.8rem;
        color: $text-light;
      }
    }
    
    .menu-arrow {
      width: 20px;
      height: 20px;
      color: $text-light;
      
      svg {
        width: 100%;
        height: 100%;
      }
    }
  }
}

.logout-section {
  .logout-btn {
    width: 100%;
    background: $white;
    border: 2px solid $danger-color;
    color: $danger-color;
    padding: 16px 20px;
    border-radius: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    box-shadow: $shadow;
    
    &:hover {
      background: $danger-color;
      color: $white;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
    }
    
    .logout-icon {
      width: 20px;
      height: 20px;
      
      svg {
        width: 100%;
        height: 100%;
      }
    }
  }
}

@media (max-width: 480px) {
  .profile-container {
    padding: 16px 12px;
  }
  
  .profile-header {
    padding: 20px;
    
    .profile-avatar {
      width: 50px;
      height: 50px;
      
      svg {
        width: 24px;
        height: 24px;
      }
    }
  }
  
  .points-summary {
    .points-card {
      padding: 20px;
      
      .points-icon {
        width: 40px;
        height: 40px;
        margin-right: 12px;
      }
      
      .points-info .points-value {
        font-size: 1.5rem;
      }
    }
    
    .points-stats {
      flex-direction: column;
      gap: 8px;
    }
  }
  
  .menu-section .menu-item {
    padding: 14px 16px;
    
    .menu-icon {
      width: 36px;
      height: 36px;
      margin-right: 12px;
      
      svg {
        width: 18px;
        height: 18px;
      }
    }
  }
}
</style>
