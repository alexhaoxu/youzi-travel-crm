<template>
  <view class="container">
    <view class="tabs">
      <view class="tab-item" :class="{ active: activeTab === 'team' }" @click="activeTab = 'team'">
        <text>团队客户</text>
      </view>
      <view class="tab-item" :class="{ active: activeTab === 'individual' }" @click="activeTab = 'individual'">
        <text>散客</text>
      </view>
    </view>

    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <input type="text" placeholder="搜索客户名称或联系人" v-model="searchText" />
      </view>
      <view class="filter-btn" @click="showFilter = !showFilter">
        <text>筛选</text>
      </view>
    </view>

    <view class="filter-panel" v-if="showFilter">
      <view class="filter-item">
        <text class="filter-label">客户状态</text>
        <picker :value="statusIndex" :range="statusOptions" range-key="label" @change="handleStatusChange">
          <view class="picker-value">{{ statusOptions[statusIndex].label }}</view>
        </picker>
      </view>
      <view class="filter-item">
        <text class="filter-label">客户来源</text>
        <picker :value="sourceIndex" :range="sourceOptions" range-key="label" @change="handleSourceChange">
          <view class="picker-value">{{ sourceOptions[sourceIndex].label }}</view>
        </picker>
      </view>
    </view>

    <view class="add-btn" @click="goToAdd">
      <text class="add-icon">+</text>
      <text>新增客户</text>
    </view>

    <view class="customer-list">
      <view class="customer-item" v-for="customer in filteredCustomers" :key="customer.id" @click="goToDetail(customer.id)">
        <view class="customer-avatar">
          <text>{{ customer.name.charAt(0) }}</text>
        </view>
        <view class="customer-info">
          <view class="customer-header">
            <text class="customer-name">{{ customer.name }}</text>
            <view class="customer-tag" v-if="activeTab === 'team'">团队</view>
            <view class="customer-tag individual" v-else>散客</view>
          </view>
          <text class="customer-contact">{{ customer.contact }} | {{ customer.phone }}</text>
          <view class="customer-meta">
            <text v-if="activeTab === 'team'">{{ customer.company }}</text>
            <text class="customer-status" :class="customer.status">{{ getStatusText(customer.status) }}</text>
          </view>
        </view>
        <text class="customer-arrow">›</text>
      </view>
    </view>

    <view class="empty-state" v-if="filteredCustomers.length === 0">
      <text class="empty-icon">📭</text>
      <text class="empty-text">暂无{{ activeTab === 'team' ? '团队' : '散客' }}客户</text>
      <view class="empty-btn" @click="goToAdd">立即添加</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { api } from '@/api/mock'
import type { Customer } from '@/types'

const activeTab = ref<'team' | 'individual'>('team')
const searchText = ref('')
const showFilter = ref(false)
const statusIndex = ref(0)
const sourceIndex = ref(0)
const customers = ref<Customer[]>([])

const statusOptions = [
  { label: '全部', value: '' },
  { label: '潜在', value: 'potential' },
  { label: '已联系', value: 'contacted' },
  { label: '洽谈中', value: 'negotiating' },
  { label: '已签约', value: 'closed' },
  { label: '流失', value: 'lost' },
]

const sourceOptions = [
  { label: '全部', value: '' },
  { label: '官网', value: 'website' },
  { label: '转介绍', value: 'referral' },
  { label: '展会', value: 'exhibition' },
  { label: '地推', value: 'ground' },
  { label: '线上广告', value: 'online' },
]

const filteredCustomers = computed(() => {
  let result = customers.value
  if (activeTab.value === 'team') {
    result = result.filter(c => c.type === 'team')
  } else {
    result = result.filter(c => c.type === 'individual')
  }
  if (searchText.value) {
    const keyword = searchText.value.toLowerCase()
    result = result.filter(c => 
      c.name.toLowerCase().includes(keyword) || 
      c.contact.toLowerCase().includes(keyword) ||
      c.phone.includes(keyword)
    )
  }
  if (statusOptions[statusIndex.value].value) {
    result = result.filter(c => c.status === statusOptions[statusIndex.value].value)
  }
  if (sourceOptions[sourceIndex.value].value) {
    result = result.filter(c => c.source === sourceOptions[sourceIndex.value].value)
  }
  return result
})

const getStatusText = (status: string) => {
  const map: Record<string, string> = {
    potential: '潜在',
    contacted: '已联系',
    negotiating: '洽谈中',
    closed: '已签约',
    lost: '流失',
  }
  return map[status] || status
}

const goToAdd = () => {
  uni.navigateTo({ url: `/pages/crm/customer/add?type=${activeTab.value}` })
}

const goToDetail = (id: string) => {
  uni.navigateTo({ url: `/pages/crm/customer/detail?id=${id}` })
}

const handleStatusChange = (e: any) => {
  statusIndex.value = e.detail.value
}

const handleSourceChange = (e: any) => {
  sourceIndex.value = e.detail.value
}

api.customers.list().then(res => {
  if (res.code === 0 && res.data) {
    customers.value = res.data
  }
})
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 120rpx;
}

.tabs {
  display: flex;
  background: #ffffff;
  padding: 20rpx 30rpx;
  gap: 20rpx;
  position: sticky;
  top: 0;
  z-index: 100;
}

.tab-item {
  flex: 1;
  padding: 20rpx;
  text-align: center;
  border-radius: 40rpx;
  background: #f5f5f5;
  transition: all 0.3s;

  text {
    font-size: 28rpx;
    color: #666666;
  }

  &.active {
    background: #1890ff;
    text {
      color: #ffffff;
    }
  }
}

.search-bar {
  display: flex;
  gap: 20rpx;
  padding: 20rpx;
  background: #ffffff;
  margin-bottom: 20rpx;
}

.search-input {
  flex: 1;
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 40rpx;
  padding: 0 24rpx;

  input {
    flex: 1;
    height: 80rpx;
    font-size: 28rpx;
  }
}

.search-icon {
  font-size: 28rpx;
  margin-right: 12rpx;
}

.filter-btn {
  padding: 0 32rpx;
  background: #f5f5f5;
  border-radius: 40rpx;
  display: flex;
  align-items: center;

  text {
    font-size: 28rpx;
    color: #666666;
  }
}

.filter-panel {
  background: #ffffff;
  padding: 20rpx;
  display: flex;
  gap: 30rpx;
  margin-bottom: 20rpx;
}

.filter-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.filter-label {
  font-size: 26rpx;
  color: #999999;
}

.picker-value {
  padding: 16rpx 20rpx;
  background: #f5f5f5;
  border-radius: 8rpx;
  font-size: 28rpx;
  color: #333333;
}

.add-btn {
  position: fixed;
  right: 30rpx;
  bottom: 200rpx;
  width: 120rpx;
  height: 120rpx;
  background: #1890ff;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(24, 144, 255, 0.4);
  z-index: 100;

  .add-icon {
    font-size: 48rpx;
    color: #ffffff;
    line-height: 1;
  }

  text:last-child {
    font-size: 20rpx;
    color: #ffffff;
    margin-top: 4rpx;
  }
}

.customer-list {
  padding: 0 20rpx;
}

.customer-item {
  display: flex;
  align-items: center;
  background: #ffffff;
  padding: 24rpx;
  margin-bottom: 16rpx;
  border-radius: 16rpx;
}

.customer-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  color: #ffffff;
  font-weight: 600;
  margin-right: 20rpx;
}

.customer-info {
  flex: 1;
}

.customer-header {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 8rpx;
}

.customer-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.customer-tag {
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  background: #e6f7ff;
  color: #1890ff;
  border-radius: 4rpx;

  &.individual {
    background: #f6ffed;
    color: #52c41a;
  }
}

.customer-contact {
  font-size: 26rpx;
  color: #666666;
  margin-bottom: 8rpx;
}

.customer-meta {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.customer-meta text:first-child {
  font-size: 24rpx;
  color: #999999;
}

.customer-status {
  font-size: 22rpx;
  padding: 4rpx 12rpx;
  background: #f6ffed;
  color: #52c41a;
  border-radius: 20rpx;

  &.contacted {
    background: #e6f7ff;
    color: #1890ff;
  }

  &.negotiating {
    background: #fff7e6;
    color: #faad14;
  }

  &.closed {
    background: #f6ffed;
    color: #52c41a;
  }

  &.lost {
    background: #fff1f0;
    color: #f5222d;
  }
}

.customer-arrow {
  font-size: 40rpx;
  color: #cccccc;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 100rpx 40rpx;
}

.empty-icon {
  font-size: 100rpx;
  margin-bottom: 20rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
  margin-bottom: 30rpx;
}

.empty-btn {
  padding: 20rpx 48rpx;
  background: #1890ff;
  border-radius: 40rpx;
  font-size: 28rpx;
  color: #ffffff;
}
</style>
