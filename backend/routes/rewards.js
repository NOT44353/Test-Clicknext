const express = require('express');
const { rewards, users, userRedemptions } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all rewards
router.get('/', (req, res) => {
  try {
    res.json({
      message: 'Rewards retrieved successfully',
      data: rewards
    });
  } catch (error) {
    console.error('Get rewards error:', error);
    res.status(500).json({
      message: 'Internal server error'
    });
  }
});

// Get single reward by ID
router.get('/:id', (req, res) => {
  try {
    const rewardId = parseInt(req.params.id);
    const reward = rewards.find(r => r.id === rewardId);

    if (!reward) {
      return res.status(404).json({
        message: 'Reward not found'
      });
    }

    res.json({
      message: 'Reward retrieved successfully',
      data: reward
    });
  } catch (error) {
    console.error('Get reward error:', error);
    res.status(500).json({
      message: 'Internal server error'
    });
  }
});

// Redeem reward
router.post('/:id/redeem', authenticateToken, (req, res) => {
  try {
    const rewardId = parseInt(req.params.id);
    const userId = req.user.id;

    // Find reward
    const reward = rewards.find(r => r.id === rewardId);
    if (!reward) {
      return res.status(404).json({
        message: 'Reward not found'
      });
    }

    // Check if already redeemed
    const userRedeemedRewards = userRedemptions.get(userId) || new Set();
    if (userRedeemedRewards.has(rewardId)) {
      return res.status(400).json({
        message: 'Reward already redeemed'
      });
    }

    // Check if user has enough points
    if (req.user.points < reward.points) {
      return res.status(400).json({
        message: 'Insufficient points'
      });
    }

    // Deduct points
    req.user.points -= reward.points;

    // Add to redeemed rewards
    userRedeemedRewards.add(rewardId);
    userRedemptions.set(userId, userRedeemedRewards);

    res.json({
      message: 'Reward redeemed successfully',
      data: {
        rewardId: reward.id,
        pointsUsed: reward.points,
        remainingPoints: req.user.points
      }
    });

  } catch (error) {
    console.error('Redeem reward error:', error);
    res.status(500).json({
      message: 'Internal server error'
    });
  }
});

// Get user's redeemed rewards
router.get('/user/redeemed', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const userRedeemedRewards = userRedemptions.get(userId) || new Set();
    const redeemedRewardsList = Array.from(userRedeemedRewards).map(rewardId => {
      return rewards.find(r => r.id === rewardId);
    }).filter(Boolean);

    res.json({
      message: 'Redeemed rewards retrieved successfully',
      data: redeemedRewardsList
    });
  } catch (error) {
    console.error('Get redeemed rewards error:', error);
    res.status(500).json({
      message: 'Internal server error'
    });
  }
});

// Get user's points
router.get('/user/points', authenticateToken, (req, res) => {
  try {
    res.json({
      message: 'User points retrieved successfully',
      data: {
        points: req.user.points
      }
    });
  } catch (error) {
    console.error('Get user points error:', error);
    res.status(500).json({
      message: 'Internal server error'
    });
  }
});

module.exports = router;
