<template>
  <view class="container">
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
        v-for="status in statusOptions" 
        :key="status.value"
        :class="{ active: currentStatus === status.value }"
        @click="currentStatus = status.value"
      >
        {{ status.label }}
      </view>
    </view>

    <view class="contract-list">
      <view 
        class="contract-card" 
        v-for="contract in filteredContracts" 
        :key="contract.id"
      >
        <view class="contract-header">
          <text class="contract-name">{{ contract.productName }}</text>
          <view class="contract-status" :class="contract.status">
            {{ getStatusLabel(contract.status) }}
          </view>
        </view>

        <view class="contract-body">
          <view class="contract-info">
            <view class="info-row">
              <text class="info-label">客户</text>
              <text class="info-value">{{ contract.customerName }}</text>
            </view>
            <view class="info-row">
              <text class="info-label">金额</text>
              <text class="info-value price">¥{{ contract.totalAmount.toLocaleString() }}</text>
            </view>
            <view class="info-row" v-if="contract.discount">
              <text class="info-label">折扣</text>
              <text class="info-value">{{ contract.discount }}%</text>
            </view>
            <view class="info-row" v-if="contract.signDate">
              <text class="info-label">签约日期</text>
              <text class="info-value">{{ contract.signDate }}</text>
            </view>
          </view>
        </view>

        <view class="contract-footer">
          <text class="contract-time">创建于 {{ contract.createdAt }}</text>
          <view class="contract-actions">
            <view class="action-btn" @click="handlePreview(contract)">
              <text>预览</text>
            </view>
            <view class="action-btn primary" @click="handleEdit(contract)">
              <text>编辑</text>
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
import type { Contract } from '@/types'

const currentStatus = ref('')
const contracts = ref<Contract[]>([])

const statusOptions = [
  { value: 'draft', label: '草稿' },
  { value: 'pending', label: '待审批' },
  { value: 'signed', label: '已签约' },
  { value: 'executing', label: '执行中' },
  { value: 'completed', label: '已完成' },
]

const filteredContracts = computed(() => {
  if (!currentStatus.value) return contracts.value
  return contracts.value.filter(c => c.status === currentStatus.value)
})

const getStatusLabel = (status: string) => {
  const map: Record<string, string> = {
    draft: '草稿',
    pending: '待审批',
    signed: '已签约',
    executing: '执行中',
    completed: '已完成',
    cancelled: '已取消',
  }
  return map[status] || status
}

const handlePreview = (contract: Contract) => {
  uni.showToast({ title: `预览合同: ${contract.productName}`, icon: 'none' })
}

const handleEdit = (contract: Contract) => {
  uni.showToast({ title: `编辑合同: ${contract.productName}`, icon: 'none' })
}

const handleAdd = () => {
  uni.showToast({ title: '新增合同', icon: 'none' })
}

api.contracts.list().then(res => {
  if (res.code === 0 && res.data) {
    contracts.value = res.data
  }
})
</script>

<style lang="scss" scoped>
.filter-bar {
  display: flex;
  gap: 16rpx;
  overflow-x: auto;
  padding-bottom: 16rpx;
  
  &::-webkit-scrollbar {
    display: none;
  }
}

.filter-item {
  padding: 12rpx 28rpx;
  background: #ffffff;
  border-radius: 32rpx;
  font-size: 26rpx;
  color: #666666;
  white-space: nowrap;
  
  &.active {
    background: #1890ff;
    color: #ffffff;
  }
}

.contract-list {
  padding-bottom: 120rpx;
}

.contract-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.contract-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.contract-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.contract-status {
  font-size: 22rpx;
  padding: 8rpx 16rpx;
  border-radius: 16rpx;
  background: #f5f5f5;
  color: #999999;

  &.pending {
    background: #fff7e6;
    color: #faad14;
  }

  &.signed {
    background: #f6ffed;
    color: #52c41a;
  }

  &.executing {
    background: #e6f7ff;
    color: #1890ff;
  }

  &.completed {
    background: #f6ffed;
    color: #52c41a;
  }
}

.contract-body {
  padding: 16rpx 0;
  border-top: 1rpx solid #f5f5f5;
  border-bottom: 1rpx solid #f5f5f5;
}

.contract-info {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.info-row {
  display: flex;
  justify-content: space-between;
}

.info-label {
  font-size: 26rpx;
  color: #999999;
}

.info-value {
  font-size: 26rpx;
  color: #1f1f1f;

  &.price {
    font-size: 32rpx;
    font-weight: 600;
    color: #f5222d;
  }
}

.contract-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16rpx;
}

.contract-time {
  font-size: 22rpx;
  color: #cccccc;
}

.contract-actions {
  display: flex;
  gap: 16rpx;
}

.action-btn {
  padding: 8rpx 20rpx;
  background: #f5f5f5;
  border-radius: 20rpx;
  font-size: 24rpx;
  color: #666666;

  &.primary {
    background: #1890ff;
    color: #ffffff;
  }
}

.add-btn {
  position: fixed;
  right: 40rpx;
  bottom: 180rpx;
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #faad14 0%, #d48806 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(250, 173, 20, 0.4);
}

.add-icon {
  font-size: 56rpx;
  color: #ffffff;
  font-weight: 300;
}
</style>
