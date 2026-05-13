<template>
  <view class="container">
    <view class="summary-card">
      <view class="summary-header">
        <text class="summary-title">本月收支</text>
        <text class="summary-period">{{ currentMonth }}</text>
      </view>
      <view class="summary-row">
        <view class="summary-item">
          <text class="summary-label">收入</text>
          <text class="summary-value income">¥{{ formatNumber(totalIncome) }}</text>
        </view>
        <view class="summary-divider"></view>
        <view class="summary-item">
          <text class="summary-label">支出</text>
          <text class="summary-value expense">¥{{ formatNumber(totalExpense) }}</text>
        </view>
        <view class="summary-divider"></view>
        <view class="summary-item">
          <text class="summary-label">利润</text>
          <text class="summary-value profit">¥{{ formatNumber(totalProfit) }}</text>
        </view>
      </view>
    </view>

    <view class="filter-bar">
      <view 
        class="filter-item" 
        :class="{ active: currentType === '' }"
        @click="currentType = ''"
      >
        全部
      </view>
      <view 
        class="filter-item" 
        :class="{ active: currentType === 'income' }"
        @click="currentType = 'income'"
      >
        收入
      </view>
      <view 
        class="filter-item" 
        :class="{ active: currentType === 'expense' }"
        @click="currentType = 'expense'"
      >
        支出
      </view>
    </view>

    <view class="accounting-list">
      <view 
        class="accounting-item" 
        v-for="item in filteredAccountings" 
        :key="item.id"
      >
        <view class="item-icon" :class="item.type">
          <text>{{ item.type === 'income' ? '📥' : '📤' }}</text>
        </view>
        <view class="item-info">
          <text class="item-category">{{ item.category }}</text>
          <text class="item-desc">{{ item.description || '-' }}</text>
        </view>
        <view class="item-amount" :class="item.type">
          {{ item.type === 'income' ? '+' : '-' }}¥{{ item.amount.toLocaleString() }}
        </view>
      </view>
    </view>

    <view class="add-btn" @click="goToAdd">
      <text class="add-icon">+</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { api } from '@/api/mock'
import type { Accounting } from '@/types'

const currentType = ref('')
const accountings = ref<Accounting[]>([])

const currentMonth = computed(() => {
  const now = new Date()
  return `${now.getFullYear()}年${now.getMonth() + 1}月`
})

const totalIncome = computed(() => {
  return accountings.value
    .filter(a => a.type === 'income')
    .reduce((sum, a) => sum + a.amount, 0)
})

const totalExpense = computed(() => {
  return accountings.value
    .filter(a => a.type === 'expense')
    .reduce((sum, a) => sum + a.amount, 0)
})

const totalProfit = computed(() => totalIncome.value - totalExpense.value)

const filteredAccountings = computed(() => {
  if (!currentType.value) return accountings.value
  return accountings.value.filter(a => a.type === currentType.value)
})

const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toLocaleString()
}

const goToAdd = () => {
  uni.navigateTo({ url: '/pages/finance/accounting/add' })
}

api.accounting.list().then(res => {
  if (res.code === 0 && res.data) {
    accountings.value = res.data
  }
})
</script>

<style lang="scss" scoped>
.summary-card {
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 20rpx;
}

.summary-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.summary-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #ffffff;
}

.summary-period {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.summary-row {
  display: flex;
  justify-content: space-around;
}

.summary-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
}

.summary-label {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.summary-value {
  font-size: 36rpx;
  font-weight: 600;
  color: #ffffff;

  &.income {
    color: #73d13d;
  }

  &.expense {
    color: #ff7875;
  }

  &.profit {
    color: #ffc53d;
  }
}

.summary-divider {
  width: 2rpx;
  height: 60rpx;
  background: rgba(255, 255, 255, 0.3);
  margin: auto 0;
}

.filter-bar {
  display: flex;
  gap: 16rpx;
  margin-bottom: 20rpx;
}

.filter-item {
  flex: 1;
  padding: 20rpx;
  background: #ffffff;
  border-radius: 12rpx;
  text-align: center;
  font-size: 28rpx;
  color: #666666;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
  
  &.active {
    background: #1890ff;
    color: #ffffff;
  }
}

.accounting-list {
  padding-bottom: 120rpx;
}

.accounting-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
  background: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
}

.item-icon {
  width: 72rpx;
  height: 72rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  margin-right: 20rpx;
  background: #f6ffed;

  &.expense {
    background: #fff1f0;
  }
}

.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.item-category {
  font-size: 30rpx;
  color: #1f1f1f;
}

.item-desc {
  font-size: 24rpx;
  color: #999999;
}

.item-amount {
  font-size: 32rpx;
  font-weight: 600;
  color: #52c41a;

  &.expense {
    color: #f5222d;
  }
}

.add-btn {
  position: fixed;
  right: 40rpx;
  bottom: 180rpx;
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(24, 144, 255, 0.4);
}

.add-icon {
  font-size: 56rpx;
  color: #ffffff;
  font-weight: 300;
}
</style>
