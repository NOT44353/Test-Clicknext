<template>
  <div class="reward-detail-container" v-if="reward">
    <!-- Header with back button -->
    <div class="detail-header">
      <button class="back-btn" @click="goBack">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
        </svg>
      </button>
      <h1>รายละเอียดสิทธิพิเศษ</h1>
    </div>
    
    <!-- Reward Image -->
    <div class="reward-image-section">
      <img :src="reward.image" :alt="reward.title" />
      <div class="reward-badge" v-if="isRedeemed(reward.id)">
        <span>แลกแล้ว</span>
      </div>
    </div>
    
    <!-- Reward Content -->
    <div class="reward-content">
      <div class="reward-header">
        <h2>{{ reward.title }}</h2>
        <div class="reward-category">{{ reward.category }}</div>
      </div>
      
      <p class="reward-description">{{ reward.description }}</p>
      
      <!-- Reward Details -->
      <div class="reward-details">
        <div class="detail-item">
          <div class="detail-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <div class="detail-content">
            <h4>คะแนนที่ใช้</h4>
            <p>{{ reward.points.toLocaleString() }} คะแนน</p>
          </div>
        </div>
        
        <div class="detail-item">
          <div class="detail-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
            </svg>
          </div>
          <div class="detail-content">
            <h4>วันที่หมดอายุ</h4>
            <p>{{ formatDate(reward.expiryDate) }}</p>
          </div>
        </div>
        
        <div class="detail-item">
          <div class="detail-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
            </svg>
          </div>
          <div class="detail-content">
            <h4>ระยะเวลาในการแลก</h4>
            <p>{{ reward.validityPeriod }}</p>
          </div>
        </div>
      </div>
      
      <!-- Terms and Conditions -->
      <div class="terms-section">
        <h3>เงื่อนไขการแลก</h3>
        <ul class="terms-list">
          <li v-for="(term, index) in reward.terms" :key="index">
            {{ term }}
          </li>
        </ul>
      </div>
      
      <!-- Action Button -->
      <div class="action-section">
        <button 
          class="redeem-btn"
          :class="{
            'redeemed': isRedeemed(reward.id),
            'insufficient': !canRedeem(reward),
            'available': canRedeem(reward)
          }"
          :disabled="!canRedeem(reward) || isRedeemed(reward.id)"
          @click="handleRedeem"
        >
          <span v-if="isRedeemed(reward.id)">แลกแล้ว</span>
          <span v-else-if="!canRedeem(reward)">คะแนนไม่เพียงพอ</span>
          <span v-else>แลกรับสิทธิ์</span>
        </button>
        
        <div class="points-info">
          <span>คะแนนคงเหลือ: {{ availablePoints.toLocaleString() }}</span>
        </div>
      </div>
    </div>
    
    <!-- Confirmation Dialog -->
    <div v-if="showConfirmDialog" class="dialog-overlay" @click="closeDialog">
      <div class="dialog-content" @click.stop>
        <div class="dialog-header">
          <h3>ยืนยันการแลกรับสิทธิ์</h3>
        </div>
        
        <div class="dialog-body">
          <p>คุณต้องการแลกรับสิทธิ์ <strong>{{ reward.title }}</strong> หรือไม่?</p>
          <div class="dialog-details">
            <div class="dialog-item">
              <span>คะแนนที่ใช้:</span>
              <span class="points">{{ reward.points.toLocaleString() }} คะแนน</span>
            </div>
            <div class="dialog-item">
              <span>คะแนนคงเหลือ:</span>
              <span class="points">{{ (availablePoints - reward.points).toLocaleString() }} คะแนน</span>
            </div>
          </div>
        </div>
        
        <div class="dialog-actions">
          <button class="btn btn-secondary" @click="closeDialog">
            ยกเลิก
          </button>
          <button class="btn" @click="confirmRedeem" :disabled="redeeming">
            <span v-if="redeeming">กำลังแลก...</span>
            <span v-else>ยืนยัน</span>
          </button>
        </div>
      </div>
    </div>
  </div>
  
  <!-- Loading State -->
  <div v-else class="loading-container">
    <div class="loading-spinner"></div>
    <p>กำลังโหลด...</p>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { usePointsStore } from '../stores/points'
import { useToast } from 'vue-toastification'

export default {
  name: 'RewardDetail',
  setup() {
    const router = useRouter()
    const route = useRoute()
    const pointsStore = usePointsStore()
    const toast = useToast()
    
    const showConfirmDialog = ref(false)
    const redeeming = ref(false)
    
    const rewardId = computed(() => route.params.id)
    const reward = computed(() => 
      pointsStore.rewards.find(r => r.id === parseInt(rewardId.value))
    )
    const availablePoints = computed(() => pointsStore.availablePoints)
    const isRedeemed = computed(() => pointsStore.isRedeemed)
    const canRedeem = computed(() => pointsStore.canRedeem)
    
    const handleRedeem = () => {
      if (canRedeem.value(reward.value) && !isRedeemed.value(reward.value.id)) {
        showConfirmDialog.value = true
      }
    }
    
    const confirmRedeem = async () => {
      redeeming.value = true
      
      try {
        const result = await pointsStore.redeemReward(reward.value.id)
        
        if (result.success) {
          toast.success(result.message)
          showConfirmDialog.value = false
        } else {
          toast.error(result.message)
        }
      } catch (error) {
        toast.error('เกิดข้อผิดพลาดในการแลกรับสิทธิ์')
      } finally {
        redeeming.value = false
      }
    }
    
    const closeDialog = () => {
      showConfirmDialog.value = false
    }
    
    const goBack = () => {
      router.go(-1)
    }
    
    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }
    
    onMounted(async () => {
      await pointsStore.fetchRewards()
    })
    
    return {
      reward,
      availablePoints,
      isRedeemed,
      canRedeem,
      showConfirmDialog,
      redeeming,
      handleRedeem,
      confirmRedeem,
      closeDialog,
      goBack,
      formatDate
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../assets/styles/main.scss';

.reward-detail-container {
  min-height: 100vh;
  background: $background-color;
}

.detail-header {
  display: flex;
  align-items: center;
  padding: 16px;
  background: $white;
  border-bottom: 1px solid $border-color;
  position: sticky;
  top: 0;
  z-index: 100;
  
  .back-btn {
    background: none;
    border: none;
    padding: 8px;
    margin-right: 12px;
    cursor: pointer;
    border-radius: 8px;
    transition: background-color 0.3s ease;
    
    &:hover {
      background: rgba(0, 0, 0, 0.1);
    }
    
    svg {
      width: 24px;
      height: 24px;
      color: $text-color;
    }
  }
  
  h1 {
    font-size: 1.2rem;
    font-weight: 600;
    color: $text-color;
  }
}

.reward-image-section {
  position: relative;
  height: 300px;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .reward-badge {
    position: absolute;
    top: 20px;
    right: 20px;
    background: $success-color;
    color: $white;
    padding: 8px 16px;
    border-radius: 25px;
    font-weight: 600;
    font-size: 0.9rem;
  }
}

.reward-content {
  padding: 24px 20px;
  background: $white;
  margin-top: -20px;
  border-radius: 20px 20px 0 0;
  position: relative;
  z-index: 10;
}

.reward-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
  
  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: $text-color;
    flex: 1;
    margin-right: 12px;
  }
  
  .reward-category {
    background: $primary-color;
    color: $white;
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
    white-space: nowrap;
  }
}

.reward-description {
  color: $text-light;
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 24px;
}

.reward-details {
  margin-bottom: 32px;
  
  .detail-item {
    display: flex;
    align-items: center;
    padding: 16px 0;
    border-bottom: 1px solid $border-color;
    
    &:last-child {
      border-bottom: none;
    }
    
    .detail-icon {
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
    
    .detail-content {
      flex: 1;
      
      h4 {
        font-size: 0.9rem;
        font-weight: 600;
        color: $text-color;
        margin-bottom: 4px;
      }
      
      p {
        font-size: 1rem;
        color: $text-light;
      }
    }
  }
}

.terms-section {
  margin-bottom: 32px;
  
  h3 {
    font-size: 1.1rem;
    font-weight: 600;
    color: $text-color;
    margin-bottom: 12px;
  }
  
  .terms-list {
    list-style: none;
    padding: 0;
    
    li {
      padding: 8px 0;
      color: $text-light;
      font-size: 0.9rem;
      line-height: 1.5;
      position: relative;
      padding-left: 20px;
      
      &:before {
        content: '•';
        color: $primary-color;
        font-weight: bold;
        position: absolute;
        left: 0;
      }
    }
  }
}

.action-section {
  .redeem-btn {
    width: 100%;
    padding: 16px;
    border: none;
    border-radius: 12px;
    font-size: 1.1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-bottom: 12px;
    
    &.available {
      background: linear-gradient(135deg, $primary-color, #6366f1);
      color: $white;
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
      }
    }
    
    &.insufficient {
      background: #9ca3af;
      color: $white;
      cursor: not-allowed;
    }
    
    &.redeemed {
      background: $success-color;
      color: $white;
      cursor: not-allowed;
    }
  }
  
  .points-info {
    text-align: center;
    color: $text-light;
    font-size: 0.9rem;
  }
}

.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  @include flex-center;
  z-index: 1000;
  padding: 20px;
}

.dialog-content {
  background: $white;
  border-radius: 16px;
  width: 100%;
  max-width: 400px;
  overflow: hidden;
  
  .dialog-header {
    padding: 20px 20px 0;
    
    h3 {
      font-size: 1.2rem;
      font-weight: 600;
      color: $text-color;
      text-align: center;
    }
  }
  
  .dialog-body {
    padding: 20px;
    text-align: center;
    
    p {
      color: $text-color;
      margin-bottom: 20px;
      line-height: 1.5;
    }
    
    .dialog-details {
      background: #f8f9fa;
      border-radius: 8px;
      padding: 16px;
      
      .dialog-item {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;
        
        &:last-child {
          margin-bottom: 0;
        }
        
        .points {
          font-weight: 600;
          color: $primary-color;
        }
      }
    }
  }
  
  .dialog-actions {
    display: flex;
    gap: 12px;
    padding: 0 20px 20px;
    
    .btn {
      flex: 1;
      padding: 12px;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }
  }
}

.loading-container {
  min-height: 100vh;
  @include flex-center;
  flex-direction: column;
  
  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 4px solid $border-color;
    border-top: 4px solid $primary-color;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 20px;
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

@media (max-width: 480px) {
  .reward-content {
    padding: 20px 16px;
  }
  
  .reward-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .reward-details .detail-item {
    .detail-icon {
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
