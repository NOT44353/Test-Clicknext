<template>
  <div class="home-container">
    <!-- Header with user info and points -->
    <div class="home-header">
      <div class="user-info">
        <div class="user-avatar">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </div>
        <div class="user-details">
          <h2>สวัสดี, {{ user?.name || 'ผู้ใช้' }}</h2>
          <p>ยินดีต้อนรับสู่ระบบ Point</p>
        </div>
      </div>
      
      <div class="points-card">
        <div class="points-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </div>
        <div class="points-info">
          <div class="points-value">{{ availablePoints.toLocaleString() }}</div>
          <div class="points-label">คะแนน</div>
        </div>
      </div>
    </div>
    
    <!-- Rewards Section -->
    <div class="rewards-section">
      <div class="section-header">
        <h3>สิทธิพิเศษสำหรับคุณ</h3>
        <router-link to="/home/reward" class="view-all-link">
          ดูทั้งหมด
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
          </svg>
        </router-link>
      </div>
      
      <!-- Rewards Carousel -->
      <div class="rewards-carousel" ref="carousel">
        <div 
          class="rewards-track" 
          :style="{ transform: `translateX(-${currentSlide * 100}%)` }"
        >
          <div 
            v-for="reward in rewards" 
            :key="reward.id"
            class="reward-card"
            @click="goToRewardDetail(reward.id)"
          >
            <div class="reward-image">
              <img :src="reward.image" :alt="reward.title" />
              <div class="reward-badge" v-if="isRedeemed(reward.id)">
                <span>แลกแล้ว</span>
              </div>
            </div>
            <div class="reward-content">
              <h4>{{ reward.title }}</h4>
              <p class="reward-description">{{ reward.description }}</p>
              <div class="reward-footer">
                <div class="reward-points">{{ reward.points }} คะแนน</div>
                <div class="reward-expiry">{{ formatDate(reward.expiryDate) }}</div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Carousel Controls -->
        <button 
          class="carousel-btn prev" 
          @click="prevSlide"
          :disabled="currentSlide === 0"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </button>
        
        <button 
          class="carousel-btn next" 
          @click="nextSlide"
          :disabled="currentSlide >= maxSlide"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
          </svg>
        </button>
      </div>
      
      <!-- Carousel Indicators -->
      <div class="carousel-indicators" v-if="maxSlide > 0">
        <button 
          v-for="index in maxSlide + 1" 
          :key="index"
          class="indicator"
          :class="{ active: currentSlide === index - 1 }"
          @click="goToSlide(index - 1)"
        ></button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { usePointsStore } from '../stores/points'

export default {
  name: 'Home',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    const pointsStore = usePointsStore()
    
    const currentSlide = ref(0)
    const carousel = ref(null)
    const autoSlideInterval = ref(null)
    
    const user = computed(() => authStore.user)
    const availablePoints = computed(() => pointsStore.availablePoints)
    const rewards = computed(() => pointsStore.rewards)
    const isRedeemed = computed(() => pointsStore.isRedeemed)
    
    const maxSlide = computed(() => Math.max(0, rewards.value.length - 1))
    
    const nextSlide = () => {
      if (currentSlide.value < maxSlide.value) {
        currentSlide.value++
      } else {
        currentSlide.value = 0
      }
    }
    
    const prevSlide = () => {
      if (currentSlide.value > 0) {
        currentSlide.value--
      } else {
        currentSlide.value = maxSlide.value
      }
    }
    
    const goToSlide = (index) => {
      currentSlide.value = index
    }
    
    const goToRewardDetail = (rewardId) => {
      router.push(`/home/reward/${rewardId}`)
    }
    
    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    }
    
    const startAutoSlide = () => {
      autoSlideInterval.value = setInterval(() => {
        nextSlide()
      }, 5000) // Auto slide every 5 seconds
    }
    
    const stopAutoSlide = () => {
      if (autoSlideInterval.value) {
        clearInterval(autoSlideInterval.value)
        autoSlideInterval.value = null
      }
    }
    
    onMounted(async () => {
      await pointsStore.fetchRewards()
      startAutoSlide()
    })
    
    onUnmounted(() => {
      stopAutoSlide()
    })
    
    return {
      user,
      availablePoints,
      rewards,
      isRedeemed,
      currentSlide,
      maxSlide,
      nextSlide,
      prevSlide,
      goToSlide,
      goToRewardDetail,
      formatDate
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../assets/styles/main.scss';

.home-container {
  padding: 20px 16px;
  max-width: 100%;
}

.home-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  
  .user-info {
    display: flex;
    align-items: center;
    flex: 1;
    
    .user-avatar {
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, $primary-color, #6366f1);
      border-radius: 50%;
      @include flex-center;
      color: $white;
      margin-right: 12px;
      
      svg {
        width: 24px;
        height: 24px;
      }
    }
    
    .user-details {
      h2 {
        font-size: 1.2rem;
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
  
  .points-card {
    background: linear-gradient(135deg, $secondary-color, #059669);
    color: $white;
    padding: 16px 20px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    min-width: 120px;
    
    .points-icon {
      width: 32px;
      height: 32px;
      margin-right: 12px;
      
      svg {
        width: 100%;
        height: 100%;
      }
    }
    
    .points-info {
      .points-value {
        font-size: 1.5rem;
        font-weight: 700;
        line-height: 1;
      }
      
      .points-label {
        font-size: 0.8rem;
        opacity: 0.9;
      }
    }
  }
}

.rewards-section {
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    
    h3 {
      font-size: 1.3rem;
      font-weight: 600;
      color: $text-color;
    }
    
    .view-all-link {
      display: flex;
      align-items: center;
      color: $primary-color;
      text-decoration: none;
      font-weight: 500;
      font-size: 0.9rem;
      
      svg {
        width: 16px;
        height: 16px;
        margin-left: 4px;
      }
      
      &:hover {
        color: darken($primary-color, 10%);
      }
    }
  }
  
  .rewards-carousel {
    position: relative;
    overflow: hidden;
    border-radius: 16px;
    
    .rewards-track {
      display: flex;
      transition: transform 0.3s ease;
      
      .reward-card {
        min-width: 100%;
        background: $white;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: $shadow;
        cursor: pointer;
        transition: transform 0.3s ease;
        
        &:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }
        
        .reward-image {
          position: relative;
          height: 200px;
          overflow: hidden;
          
          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          
          .reward-badge {
            position: absolute;
            top: 12px;
            right: 12px;
            background: $success-color;
            color: $white;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
          }
        }
        
        .reward-content {
          padding: 20px;
          
          h4 {
            font-size: 1.1rem;
            font-weight: 600;
            color: $text-color;
            margin-bottom: 8px;
          }
          
          .reward-description {
            color: $text-light;
            font-size: 0.9rem;
            margin-bottom: 16px;
            line-height: 1.4;
          }
          
          .reward-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            
            .reward-points {
              color: $primary-color;
              font-weight: 600;
              font-size: 1rem;
            }
            
            .reward-expiry {
              color: $text-light;
              font-size: 0.8rem;
            }
          }
        }
      }
    }
    
    .carousel-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(255, 255, 255, 0.9);
      border: none;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      @include flex-center;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      z-index: 10;
      
      &:hover:not(:disabled) {
        background: $white;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }
      
      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      
      svg {
        width: 20px;
        height: 20px;
        color: $text-color;
      }
      
      &.prev {
        left: 12px;
      }
      
      &.next {
        right: 12px;
      }
    }
  }
  
  .carousel-indicators {
    display: flex;
    justify-content: center;
    margin-top: 20px;
    gap: 8px;
    
    .indicator {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      border: none;
      background: $border-color;
      cursor: pointer;
      transition: all 0.3s ease;
      
      &.active {
        background: $primary-color;
        transform: scale(1.2);
      }
    }
  }
}

@media (max-width: 480px) {
  .home-container {
    padding: 16px 12px;
  }
  
  .home-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    
    .points-card {
      width: 100%;
      justify-content: center;
    }
  }
  
  .rewards-section {
    .section-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }
  }
}
</style>
