<template>
  <view class="container">
    <view class="tabs-bar">
      <view 
        class="tab-item" 
        v-for="tab in tabs" 
        :key="tab.key"
        :class="{ active: activeTab === tab.key }"
        @click="switchTab(tab.key)"
      >
        <text class="tab-icon">{{ tab.icon }}</text>
        <text class="tab-text">{{ tab.label }}</text>
      </view>
    </view>

    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <input type="text" :placeholder="`搜索${currentTabLabel}`" v-model="searchText" />
      </view>
    </view>

    <view class="add-btn" @click="goToAdd">
      <text class="add-icon">+</text>
      <text>新增{{ currentTabLabel }}</text>
    </view>

    <view class="resource-list">
      <view class="resource-item" v-for="item in filteredList" :key="item.id" @click="goToDetail(item.id)">
        <view class="resource-icon">{{ currentTabIcon }}</view>
        <view class="resource-info">
          <text class="resource-name">{{ item.name }}</text>
          <text class="resource-manager">{{ item.manager || item.contact }} | {{ item.phone }}</text>
          <text class="resource-address">{{ item.address }}</text>
        </view>
        <text class="resource-arrow">›</text>
      </view>
    </view>

    <view class="empty-state" v-if="filteredList.length === 0">
      <text class="empty-icon">{{ currentTabIcon }}</text>
      <text class="empty-text">暂无{{ currentTabLabel }}资源</text>
      <view class="empty-btn" @click="goToAdd">立即添加</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { api } from '@/api/mock'

interface ResourceItem {
  id: string
  name: string
  manager?: string
  contact?: string
  phone: string
  address: string
}

const tabs = [
  { key: 'scenic', label: '景区', icon: '🏞️' },
  { key: 'hotel', label: '酒店', icon: '🏨' },
  { key: 'restaurant', label: '餐厅', icon: '🍽️' },
  { key: 'vehicle', label: '车队', icon: '🚗' },
  { key: 'guide', label: '导游', icon: '🧑' },
  { key: 'shopping', label: '购物点', icon: '🛍️' },
]

const activeTab = ref('scenic')
const searchText = ref('')
const resourceList = ref<ResourceItem[]>([])

const currentTabLabel = computed(() => {
  const tab = tabs.find(t => t.key === activeTab.value)
  return tab?.label || ''
})

const currentTabIcon = computed(() => {
  const tab = tabs.find(t => t.key === activeTab.value)
  return tab?.icon || ''
})

const filteredList = computed(() => {
  if (!searchText.value) return resourceList.value
  const keyword = searchText.value.toLowerCase()
  return resourceList.value.filter(item => 
    item.name.toLowerCase().includes(keyword) || 
    (item.manager && item.manager.toLowerCase().includes(keyword)) ||
    (item.contact && item.contact.toLowerCase().includes(keyword))
  )
})

const switchTab = (key: string) => {
  activeTab.value = key
  searchText.value = ''
  loadData()
}

const goToAdd = () => {
  uni.navigateTo({ url: `/pages/resource/${activeTab.value}/add` })
}

const goToDetail = (id: string) => {
  uni.navigateTo({ url: `/pages/resource/${activeTab.value}/detail?id=${id}` })
}

const loadData = () => {
  api[activeTab.value].list().then(res => {
    if (res.code === 0 && res.data) {
      resourceList.value = res.data
    }
  })
}

watch(activeTab, () => {
  loadData()
})

loadData()
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 120rpx;
}

.tabs-bar {
  display: flex;
  background: #ffffff;
  padding: 16rpx 12rpx;
  gap: 8rpx;
  overflow-x: auto;
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12rpx 20rpx;
  border-radius: 12rpx;
  background: #f5f5f5;
  flex-shrink: 0;
  transition: all 0.3s;

  &.active {
    background: #1890ff;
    
    .tab-text {
      color: #ffffff;
    }
  }
}

.tab-icon {
  font-size: 32rpx;
  margin-bottom: 4rpx;
}

.tab-text {
  font-size: 22rpx;
  color: #666666;
}

.search-bar {
  padding: 20rpx;
  background: #ffffff;
}

.search-input {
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

.add-btn {
  position: fixed;
  right: 30rpx;
  bottom: 200rpx;
  width: 120rpx;
  height: 120rpx;
  background: #52c41a;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(82, 196, 26, 0.4);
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

.resource-list {
  padding: 20rpx;
}

.resource-item {
  display: flex;
  align-items: center;
  background: #ffffff;
  padding: 24rpx;
  margin-bottom: 16rpx;
  border-radius: 16rpx;
}

.resource-icon {
  font-size: 48rpx;
  margin-right: 20rpx;
}

.resource-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.resource-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.resource-manager {
  font-size: 26rpx;
  color: #666666;
}

.resource-address {
  font-size: 24rpx;
  color: #999999;
}

.resource-arrow {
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
  background: #52c41a;
  border-radius: 40rpx;
  font-size: 28rpx;
  color: #ffffff;
}
</style>
