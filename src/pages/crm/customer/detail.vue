<template>
  <view class="container">
    <view class="header-card">
      <view class="avatar-section">
        <view class="avatar">
          <text>{{ customer?.name?.charAt(0) }}</text>
        </view>
        <view class="header-info">
          <text class="customer-name">{{ customer?.name }}</text>
          <text class="customer-status" :class="customer?.status">
            {{ getStatusLabel(customer?.status || '') }}
          </text>
        </view>
      </view>
      <view class="contact-info">
        <view class="contact-item">
          <text class="contact-icon">📞</text>
          <text class="contact-text">{{ customer?.phone }}</text>
        </view>
        <view class="contact-item" v-if="customer?.email">
          <text class="contact-icon">📧</text>
          <text class="contact-text">{{ customer?.email }}</text>
        </view>
      </view>
    </view>

    <view class="info-card">
      <view class="card-title">
        <text class="title-icon">🏢</text>
        <text>公司信息</text>
      </view>
      <view class="info-list">
        <view class="info-item">
          <text class="info-label">公司名称</text>
          <text class="info-value">{{ customer?.company || '-' }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">客户来源</text>
          <text class="info-value">{{ customer?.source }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">创建时间</text>
          <text class="info-value">{{ customer?.createdAt }}</text>
        </view>
      </view>
    </view>

    <view class="info-card">
      <view class="card-title">
        <text class="title-icon">📝</text>
        <text>跟进记录</text>
      </view>
      <view class="follow-list">
        <view class="follow-item" v-for="(follow, index) in followRecords" :key="index">
          <view class="follow-dot"></view>
          <view class="follow-content">
            <view class="follow-header">
              <text class="follow-date">{{ follow.date }}</text>
              <text class="follow-type" :class="follow.type">{{ getFollowType(follow.type) }}</text>
            </view>
            <text class="follow-note">{{ follow.note }}</text>
          </view>
        </view>
      </view>
    </view>

    <view class="info-card" v-if="customer?.remark">
      <view class="card-title">
        <text class="title-icon">💬</text>
        <text>备注信息</text>
      </view>
      <text class="remark-text">{{ customer?.remark }}</text>
    </view>

    <view class="bottom-actions">
      <view class="action-btn secondary" @click="handleEdit">
        <text>编辑</text>
      </view>
      <view class="action-btn primary" @click="handleFollow">
        <text>发起跟进</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { api } from '@/api/mock'
import type { Customer } from '@/types'

const customer = ref<Customer | null>(null)

const followRecords = [
  { date: '2026-05-10', type: 'call', note: '电话沟通，客户有意向合作，预算约5万' },
  { date: '2026-05-08', type: 'meeting', note: '首次拜访，介绍公司产品和服务' },
  { date: '2026-05-05', type: 'wechat', note: '微信添加好友，初步了解需求' },
]

const getStatusLabel = (status: string) => {
  const map: Record<string, string> = {
    potential: '潜在客户',
    contacted: '已联系',
    negotiating: '洽谈中',
    closed: '已签约',
    lost: '流失',
  }
  return map[status] || status
}

const getFollowType = (type: string) => {
  const map: Record<string, string> = {
    call: '电话',
    meeting: '面谈',
    wechat: '微信',
    email: '邮件',
  }
  return map[type] || type
}

const handleEdit = () => {
  uni.navigateTo({ url: `/pages/crm/customer/add?id=${customer.value?.id}` })
}

const handleFollow = () => {
  uni.showToast({ title: '正在发起跟进...', icon: 'none' })
}

onLoad((options) => {
  const id = options?.id || '1'
  api.customers.get(id).then(res => {
    if (res.code === 0 && res.data) {
      customer.value = res.data
    }
  })
})
</script>

<style lang="scss" scoped>
.header-card {
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  padding: 40rpx;
  border-radius: 0 0 32rpx 32rpx;
  margin-bottom: 20rpx;
}

.avatar-section {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
}

.avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  color: #ffffff;
  font-weight: 600;
  margin-right: 24rpx;
}

.header-info {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.customer-name {
  font-size: 40rpx;
  font-weight: 600;
  color: #ffffff;
}

.customer-status {
  font-size: 24rpx;
  padding: 6rpx 16rpx;
  border-radius: 16rpx;
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  width: fit-content;
}

.contact-info {
  display: flex;
  gap: 32rpx;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.contact-icon {
  font-size: 28rpx;
}

.contact-text {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.9);
}

.info-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.card-title {
  display: flex;
  align-items: center;
  gap: 12rpx;
  font-size: 30rpx;
  font-weight: 600;
  color: #1f1f1f;
  margin-bottom: 20rpx;
}

.title-icon {
  font-size: 28rpx;
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 12rpx 0;
  border-bottom: 1rpx solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }
}

.info-label {
  font-size: 26rpx;
  color: #999999;
}

.info-value {
  font-size: 26rpx;
  color: #1f1f1f;
}

.follow-list {
  padding-left: 16rpx;
}

.follow-item {
  display: flex;
  gap: 20rpx;
  padding: 16rpx 0;
  border-bottom: 1rpx solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }
}

.follow-dot {
  width: 12rpx;
  height: 12rpx;
  border-radius: 50%;
  background: #1890ff;
  margin-top: 8rpx;
  flex-shrink: 0;
}

.follow-content {
  flex: 1;
}

.follow-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8rpx;
}

.follow-date {
  font-size: 24rpx;
  color: #999999;
}

.follow-type {
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 12rpx;
  background: #e6f7ff;
  color: #1890ff;

  &.meeting {
    background: #fff7e6;
    color: #faad14;
  }

  &.wechat {
    background: #f6ffed;
    color: #52c41a;
  }

  &.email {
    background: #f9f0ff;
    color: #722ed1;
  }
}

.follow-note {
  font-size: 26rpx;
  color: #1f1f1f;
  line-height: 1.5;
}

.remark-text {
  font-size: 26rpx;
  color: #1f1f1f;
  line-height: 1.6;
}

.bottom-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: 24rpx;
  padding: 24rpx 32rpx;
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  background: #ffffff;
  box-shadow: 0 -2rpx 16rpx rgba(0, 0, 0, 0.08);
}

.action-btn {
  flex: 1;
  padding: 24rpx;
  border-radius: 48rpx;
  text-align: center;
  font-size: 30rpx;
  font-weight: 500;

  &.primary {
    background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
    color: #ffffff;
  }

  &.secondary {
    background: #f5f5f5;
    color: #666666;
    border: 2rpx solid #e8e8e8;
  }
}
</style>
