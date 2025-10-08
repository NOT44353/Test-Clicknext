import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const usePointsStore = defineStore('points', () => {
  const points = ref(1000) // เริ่มต้นด้วย 1000 คะแนน
  const rewards = ref([])
  const redeemedRewards = ref(new Set())

  const availablePoints = computed(() => points.value)

  const fetchRewards = async () => {
    try {
      const response = await axios.get('/api/rewards')
      rewards.value = response.data
    } catch (error) {
      console.error('Failed to fetch rewards:', error)
    }
  }

  const redeemReward = async (rewardId) => {
    try {
      const reward = rewards.value.find(r => r.id === rewardId)
      if (!reward) {
        throw new Error('Reward not found')
      }

      if (points.value < reward.points) {
        throw new Error('Insufficient points')
      }

      if (redeemedRewards.value.has(rewardId)) {
        throw new Error('Reward already redeemed')
      }

      const response = await axios.post(`/api/rewards/${rewardId}/redeem`)
      
      // Update local state
      points.value -= reward.points
      redeemedRewards.value.add(rewardId)
      
      return { success: true, message: 'Reward redeemed successfully!' }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || error.message || 'Failed to redeem reward' 
      }
    }
  }

  const isRedeemed = (rewardId) => {
    return redeemedRewards.value.has(rewardId)
  }

  const canRedeem = (reward) => {
    return points.value >= reward.points && !redeemedRewards.value.has(reward.id)
  }

  return {
    points,
    rewards,
    redeemedRewards,
    availablePoints,
    fetchRewards,
    redeemReward,
    isRedeemed,
    canRedeem
  }
})
