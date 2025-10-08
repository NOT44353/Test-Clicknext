<template>
  <div class="reward-container">
    <div class="reward-header">
      <h1>สิทธิพิเศษทั้งหมด</h1>
      <p>แลกรับสิทธิพิเศษด้วยคะแนนของคุณ</p>
    </div>
    
    <!-- Filter Tabs -->
    <div class="filter-tabs">
      <button 
        v-for="filter in filters" 
        :key="filter.key"
        class="filter-tab"
        :class="{ active: activeFilter === filter.key }"
        @click="setActiveFilter(filter.key)"
      >
        {{ filter.label }}
      </button>
    </div>
    
    <!-- Rewards Grid -->
    <div class="rewards-grid" v-if="filteredRewards.length > 0">
      <div 
        v-for="reward in filteredRewards" 
        :key="reward.id"
        class="reward-item"
        @click="goToRewardDetail(reward.id)"
      >
        <div class="reward-image">
          <img :src="reward.image" :alt="reward.title" />
          <div class="reward-badge" v-if="isRedeemed(reward.id)">
            <span>แลกแล้ว</span>
          </div>
          <div class="reward-category">{{ reward.category }}</div>
        </div>
        
        <div class="reward-content">
          <h3>{{ reward.title }}</h3>
          <p class="reward-description">{{ reward.description }}</p>
          
          <div class="reward-details">
            <div class="reward-points">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              {{ reward.points }} คะแนน
            </div>
            
            <div class="reward-expiry">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
              </svg>
              {{ formatDate(reward.expiryDate) }}
            </div>
          </div>
          
          <div class="reward-status">
            <span 
              class="status-badge"
              :class="{
                'redeemed': isRedeemed(reward.id),
                'insufficient': !canRedeem(reward),
                'available': canRedeem(reward)
              }"
            >
              <span v-if="isRedeemed(reward.id)">แลกแล้ว</span>
              <span v-else-if="!canRedeem(reward)">คะแนนไม่เพียงพอ</span>
              <span v-else>พร้อมแลก</span>
            </span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Empty State -->
    <div v-else class="empty-state">
      <div class="empty-icon">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      </div>
      <h3>ไม่พบสิทธิพิเศษ</h3>
      <p>ไม่มีสิทธิพิเศษในหมวดหมู่นี้</p>
    </div>
    
    <!-- Loading State -->
    <div v-if="loading" class="loading-state">
      <div class="loading-spinner"></div>
      <p>กำลังโหลดสิทธิพิเศษ...</p>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePointsStore } from '../stores/points'

export default {
  name: 'Reward',
  setup() {
    const router = useRouter()
    const pointsStore = usePointsStore()
    
    const loading = ref(false)
    const activeFilter = ref('all')
    
    const filters = [
      { key: 'all', label: 'ทั้งหมด' },
      { key: 'food', label: 'อาหาร' },
      { key: 'discount', label: 'ส่วนลด' },
      { key: 'gift', label: 'ของขวัญ' }
    ]
    
    const rewards = computed(() => pointsStore.rewards)
    const isRedeemed = computed(() => pointsStore.isRedeemed)
    const canRedeem = computed(() => pointsStore.canRedeem)
    
    const filteredRewards = computed(() => {
      if (activeFilter.value === 'all') {
        return rewards.value
      }
      return rewards.value.filter(reward => reward.category === activeFilter.value)
    })
    
    const setActiveFilter = (filter) => {
      activeFilter.value = filter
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
    
    onMounted(async () => {
      loading.value = true
      await pointsStore.fetchRewards()
      loading.value = false
    })
    
    return {
      loading,
      activeFilter,
      filters,
      rewards,
      filteredRewards,
      isRedeemed,
      canRedeem,
      setActiveFilter,
      goToRewardDetail,
      formatDate
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../assets/styles/main.scss';

.reward-container {
  padding: 20px 16px;
  max-width: 100%;
}

.reward-header {
  text-align: center;
  margin-bottom: 30px;
  
  h1 {
    font-size: 1.8rem;
    font-weight: 700;
    color: $text-color;
    margin-bottom: 8px;
  }
  
  p {
    color: $text-light;
    font-size: 1rem;
  }
}

.filter-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  overflow-x: auto;
  padding-bottom: 4px;
  
  .filter-tab {
    background: $white;
    border: 2px solid $border-color;
    border-radius: 25px;
    padding: 10px 20px;
    font-weight: 500;
    color: $text-light;
    cursor: pointer;
    transition: all 0.3s ease;
    white-space: nowrap;
    flex-shrink: 0;
    
    &:hover {
      border-color: $primary-color;
      color: $primary-color;
    }
    
    &.active {
      background: $primary-color;
      border-color: $primary-color;
      color: $white;
    }
  }
}

.rewards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  
  .reward-item {
    background: $white;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: $shadow;
    cursor: pointer;
    transition: all 0.3s ease;
    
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
        padding: 6px 12px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
      }
      
      .reward-category {
        position: absolute;
        top: 12px;
        left: 12px;
        background: rgba(0, 0, 0, 0.7);
        color: $white;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 500;
      }
    }
    
    .reward-content {
      padding: 20px;
      
      h3 {
        font-size: 1.2rem;
        font-weight: 600;
        color: $text-color;
        margin-bottom: 8px;
        line-height: 1.3;
      }
      
      .reward-description {
        color: $text-light;
        font-size: 0.9rem;
        margin-bottom: 16px;
        line-height: 1.4;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      
      .reward-details {
        display: flex;
        justify-content: space-between;
        margin-bottom: 16px;
        
        .reward-points,
        .reward-expiry {
          display: flex;
          align-items: center;
          font-size: 0.9rem;
          color: $text-light;
          
          svg {
            width: 16px;
            height: 16px;
            margin-right: 6px;
          }
        }
        
        .reward-points {
          color: $primary-color;
          font-weight: 600;
        }
      }
      
      .reward-status {
        .status-badge {
          display: inline-block;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          
          &.available {
            background: rgba(16, 185, 129, 0.1);
            color: $success-color;
          }
          
          &.insufficient {
            background: rgba(239, 68, 68, 0.1);
            color: $danger-color;
          }
          
          &.redeemed {
            background: rgba(107, 114, 128, 0.1);
            color: $text-light;
          }
        }
      }
    }
  }
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  
  .empty-icon {
    width: 80px;
    height: 80px;
    margin: 0 auto 20px;
    color: $text-light;
    
    svg {
      width: 100%;
      height: 100%;
    }
  }
  
  h3 {
    font-size: 1.3rem;
    font-weight: 600;
    color: $text-color;
    margin-bottom: 8px;
  }
  
  p {
    color: $text-light;
    font-size: 1rem;
  }
}

.loading-state {
  text-align: center;
  padding: 60px 20px;
  
  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 4px solid $border-color;
    border-top: 4px solid $primary-color;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 20px;
  }
  
  p {
    color: $text-light;
    font-size: 1rem;
  }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@media (max-width: 768px) {
  .rewards-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .reward-container {
    padding: 16px 12px;
  }
  
  .filter-tabs {
    margin-bottom: 20px;
  }
}

@media (max-width: 480px) {
  .reward-header h1 {
    font-size: 1.5rem;
  }
  
  .rewards-grid .reward-item .reward-content {
    padding: 16px;
  }
}
</style>
