<template>
  <view class="container">
    <view class="summary-card">
      <view class="summary-header">
        <text class="summary-title">客户收款</text>
        <text class="summary-count">共 {{ customerPays.length }} 笔</text>
      </view>
      <view class="summary-stats">
        <view class="stat-item">
          <text class="stat-value">¥{{ formatNumber(totalUnpaid) }}</text>
          <text class="stat-label">待收款</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">¥{{ formatNumber(totalPaid) }}</text>
          <text class="stat-label">已收款</text>
        </view>
      </view>
    </view>

    <view class="filter-bar">
      <view 
        class="filter-item" 
        :class="{ active: currentStatus === '' }"
        @click="currentStatus = ''"
      >
        全部
      </view>
      <view 
        class="filter-item" 
        :class="{ active: currentStatus === 'unpaid' }"
        @click="currentStatus = 'unpaid'"
      >
        待收款
      </view>
      <view 
        class="filter-item" 
        :class="{ active: currentStatus === 'partial' }"
        @click="currentStatus = 'partial'"
      >
        部分收款
      </view>
      <view 
        class="filter-item" 
        :class="{ active: currentStatus === 'paid' }"
        @click="currentStatus = 'paid'"
      >
        已完成
      </view>
    </view>

    <view class="pay-list">
      <view 
        class="pay-card" 
        v-for="pay in filteredPays" 
        :key="pay.id"
      >
        <view class="pay-header">
          <view class="customer-info">
            <view class="customer-avatar">
              <text>{{ pay.customerName.charAt(0) }}</text>
            </view>
            <view class="customer-detail">
              <text class="customer-name">{{ pay.customerName }}</text>
              <text class="contract-info" v-if="pay.contractId">合同 #{{ pay.contractId }}</text>
            </view>
          </view>
          <view class="pay-status" :class="pay.status">
            {{ getStatusLabel(pay.status) }}
          </view>
        </view>

        <view class="pay-body">
          <view class="pay-amount">
            <text class="amount-label">应收金额</text>
            <text class="amount-value">¥{{ pay.amount.toLocaleString() }}</text>
          </view>
          <view class="pay-due">
            <text class="due-label">到期日期</text>
            <text class="due-value" :class="{ overdue: isOverdue(pay.dueDate) }">
              {{ pay.dueDate }}
            </text>
          </view>
          <view class="pay-progress">
            <view class="progress-bar">
              <view 
                class="progress-fill" 
                :style="{ width: getProgress(pay) + '%' }"
              ></view>
            </view>
            <text class="progress-text">已收 {{ getProgress(pay) }}%</text>
          </view>
        </view>

        <view class="pay-footer">
          <text class="paid-info">已收: ¥{{ pay.paidAmount.toLocaleString() }}</text>
          <view class="pay-actions">
            <view 
              class="action-btn" 
              v-if="pay.status !== 'paid'"
              @click="handleReceive(pay)"
            >
              <text>收款</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view class="add-btn" @click="handleAdd">
      <text class="add-icon">+</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { api } from '@/api/mock'
import type { CustomerPay } from '@/types'

const currentStatus = ref('')
const customerPays = ref<CustomerPay[]>([])

const filteredPays = computed(() => {
  if (!currentStatus.value) return customerPays.value
  return customerPays.value.filter(p => p.status === currentStatus.value)
})

const totalUnpaid = computed(() => {
  return customerPays.value
    .filter(p => p.status !== 'paid')
    .reduce((sum, p) => sum + (p.amount - p.paidAmount), 0)
})

const totalPaid = computed(() => {
  return customerPays.value.reduce((sum, p) => sum + p.paidAmount, 0)
})

const getStatusLabel = (status: string) => {
  const map: Record<string, string> = {
    unpaid: '待收款',
    partial: '部分收款',
    paid: '已完成',
  }
  return map[status] || status
}

const isOverdue = (date: string) => {
  return new Date(date) < new Date()
}

const getProgress = (pay: CustomerPay) => {
  return Math.round((pay.paidAmount / pay.amount) * 100)
}

const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toLocaleString()
}

const handleReceive = (pay: CustomerPay) => {
  uni.showModal({
    title: '确认收款',
    editable: true,
    placeholderText: `应收 ¥${(pay.amount - pay.paidAmount).toLocaleString()}`,
    success: (res) => {
      if (res.confirm && res.content) {
        api.customerPays.receive(pay.id, parseFloat(res.content)).then(() => {
          uni.showToast({ title: '收款成功', icon: 'success' })
        })
      }
    }
  })
}

const handleAdd = () => {
  uni.showToast({ title: '新增收款', icon: 'none' })
}

api.customerPays.list().then(res => {
  if (res.code === 0 && res.data) {
    customerPays.value = res.data
  }
})
</script>

<style lang="scss" scoped>
.summary-card {
  background: linear-gradient(135deg, #52c41a 0%, #389e0d 100%);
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
  font-size: 32rpx;
  font-weight: 600;
  color: #ffffff;
}

.summary-count {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.summary-stats {
  display: flex;
  justify-content: space-around;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
}

.stat-value {
  font-size: 44rpx;
  font-weight: 700;
  color: #ffffff;
}

.stat-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

.stat-divider {
  width: 2rpx;
  height: 60rpx;
  background: rgba(255, 255, 255, 0.3);
  margin: auto 0;
}

.filter-bar {
  display: flex;
  gap: 12rpx;
  overflow-x: auto;
  padding-bottom: 16rpx;
  
  &::-webkit-scrollbar {
    display: none;
  }
}

.filter-item {
  padding: 12rpx 24rpx;
  background: #ffffff;
  border-radius: 32rpx;
  font-size: 26rpx;
  color: #666666;
  white-space: nowrap;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
  
  &.active {
    background: #52c41a;
    color: #ffffff;
  }
}

.pay-list {
  padding-bottom: 120rpx;
}

.pay-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.pay-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20rpx;
}

.customer-info {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.customer-avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #52c41a 0%, #389e0d 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #ffffff;
  font-weight: 600;
}

.customer-detail {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.customer-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.contract-info {
  font-size: 24rpx;
  color: #999999;
}

.pay-status {
  font-size: 22rpx;
  padding: 8rpx 16rpx;
  border-radius: 16rpx;
  background: #fff1f0;
  color: #f5222d;

  &.partial {
    background: #fff7e6;
    color: #faad14;
  }

  &.paid {
    background: #f6ffed;
    color: #52c41a;
  }
}

.pay-body {
  padding: 16rpx 0;
  border-top: 1rpx solid #f5f5f5;
  border-bottom: 1rpx solid #f5f5f5;
}

.pay-amount, .pay-due {
  display: flex;
  justify-content: space-between;
  padding: 12rpx 0;
}

.amount-label, .due-label {
  font-size: 26rpx;
  color: #999999;
}

.amount-value {
  font-size: 36rpx;
  font-weight: 600;
  color: #52c41a;
}

.due-value {
  font-size: 26rpx;
  color: #1f1f1f;

  &.overdue {
    color: #f5222d;
  }
}

.pay-progress {
  padding-top: 12rpx;
}

.progress-bar {
  height: 12rpx;
  background: #f0f0f0;
  border-radius: 6rpx;
  overflow: hidden;
  margin-bottom: 8rpx;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #52c41a 0%, #73d13d 100%);
  border-radius: 6rpx;
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 24rpx;
  color: #999999;
}

.pay-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16rpx;
}

.paid-info {
  font-size: 24rpx;
  color: #999999;
}

.pay-actions {
  display: flex;
  gap: 16rpx;
}

.action-btn {
  padding: 12rpx 24rpx;
  background: #52c41a;
  border-radius: 24rpx;
  font-size: 26rpx;
  color: #ffffff;
}

.add-btn {
  position: fixed;
  right: 40rpx;
  bottom: 180rpx;
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #52c41a 0%, #389e0d 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(82, 196, 26, 0.4);
}

.add-icon {
  font-size: 56rpx;
  color: #ffffff;
  font-weight: 300;
}
</style>
