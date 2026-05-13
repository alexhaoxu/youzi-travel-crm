<template>
  <view class="container">
    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <input type="text" placeholder="搜索酒店名称" v-model="searchText" />
      </view>
    </view>

    <view class="add-btn" @click="goToAdd">
      <text class="add-icon">+</text>
      <text>新增酒店</text>
    </view>

    <view class="resource-list">
      <view class="resource-item" v-for="item in filteredList" :key="item.id" @click="goToDetail(item.id)">
        <view class="resource-icon">🏨</view>
        <view class="resource-info">
          <view class="resource-header">
            <text class="resource-name">{{ item.name }}</text>
            <view class="star-rating">
              <text v-for="i in 5" :key="i" class="star">{{ i <= item.star ? '★' : '☆' }}</text>
            </view>
          </view>
          <text class="resource-manager">{{ item.manager }} | {{ item.phone }}</text>
          <text class="resource-address">{{ item.address }}</text>
        </view>
        <text class="resource-arrow">›</text>
      </view>
    </view>

    <view class="empty-state" v-if="filteredList.length === 0">
      <text class="empty-icon">🏨</text>
      <text class="empty-text">暂无酒店资源</text>
      <view class="empty-btn" @click="goToAdd">立即添加</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { api } from '@/api/mock'

interface Hotel {
  id: string
  name: string
  manager: string
  phone: string
  address: string
  star: number
}

const searchText = ref('')
const hotelList = ref<Hotel[]>([])

const filteredList = computed(() => {
  if (!searchText.value) return hotelList.value
  const keyword = searchText.value.toLowerCase()
  return hotelList.value.filter(item => 
    item.name.toLowerCase().includes(keyword) || 
    item.manager.toLowerCase().includes(keyword)
  )
})

const goToAdd = () => {
  uni.navigateTo({ url: '/pages/resource/hotel/add' })
}

const goToDetail = (id: string) => {
  uni.navigateTo({ url: `/pages/resource/hotel/detail?id=${id}` })
}

api.hotel.list().then(res => {
  if (res.code === 0 && res.data) {
    hotelList.value = res.data
  }
})
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 120rpx;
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
  background: #faad14;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(250, 173, 20, 0.4);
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

.resource-header {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.resource-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.star-rating {
  display: flex;
  
  .star {
    font-size: 24rpx;
    color: #faad14;
  }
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
  background: #faad14;
  border-radius: 40rpx;
  font-size: 28rpx;
  color: #ffffff;
}
</style>
