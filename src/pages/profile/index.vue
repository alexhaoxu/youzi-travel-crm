<template>
  <view class="container">
    <view class="header-card">
      <view class="user-info">
        <view class="user-avatar">
          <text>{{ userAvatar }}</text>
        </view>
        <view class="user-detail">
          <text class="user-name">{{ userName }}</text>
          <text class="user-role">{{ userPosition }}</text>
        </view>
      </view>
      <view class="edit-btn" @click="handleEdit">
        <text>编辑</text>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-title">业务管理</view>
      <view class="menu-list">
        <view class="menu-item" @click="goTo('/pages/crm/customer/list')">
          <text class="menu-icon">👥</text>
          <text class="menu-text">客户管理</text>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @click="goTo('/pages/crm/lead/list')">
          <text class="menu-icon">🎯</text>
          <text class="menu-text">线索管理</text>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @click="goTo('/pages/crm/contract/list')">
          <text class="menu-icon">📄</text>
          <text class="menu-text">合同管理</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-title">财务管理</view>
      <view class="menu-list">
        <view class="menu-item" @click="goTo('/pages/finance/accounting/list')">
          <text class="menu-icon">📝</text>
          <text class="menu-text">记账管理</text>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @click="goTo('/pages/finance/salary/list')">
          <text class="menu-icon">💰</text>
          <text class="menu-text">工资管理</text>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @click="goTo('/pages/finance/supplier/list')">
          <text class="menu-icon">🏭</text>
          <text class="menu-text">供应商结算</text>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @click="goTo('/pages/finance/customer-pay/list')">
          <text class="menu-icon">💳</text>
          <text class="menu-text">客户收款</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-title">数据报表</view>
      <view class="menu-list">
        <view class="menu-item" @click="goTo('/pages/finance/profit/index')">
          <text class="menu-icon">📈</text>
          <text class="menu-text">利润统计</text>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @click="goTo('/pages/statistics/index')">
          <text class="menu-icon">📊</text>
          <text class="menu-text">数据报表</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-title">系统设置</view>
      <view class="menu-list">
        <view class="menu-item" @click="handleSettings">
          <text class="menu-icon">⚙️</text>
          <text class="menu-text">个人设置</text>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @click="handleAbout">
          <text class="menu-icon">ℹ️</text>
          <text class="menu-text">关于我们</text>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item logout" @click="handleLogout">
          <text class="menu-icon">🚪</text>
          <text class="menu-text">退出登录</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
    </view>

    <view class="version-info">
      <text>柚子旅游CRM v1.0.0</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const userName = computed(() => userStore.user?.name || '员工A')
const userPosition = computed(() => userStore.user?.position || '销售经理')
const userAvatar = computed(() => {
  const name = userStore.user?.name || '员工'
  return name.charAt(0)
})

const goTo = (url: string) => {
  uni.switchTab({ url }).catch(() => {
    uni.navigateTo({ url })
  })
}

const handleEdit = () => {
  uni.showToast({ title: '编辑资料', icon: 'none' })
}

const handleSettings = () => {
  uni.showToast({ title: '个人设置', icon: 'none' })
}

const handleAbout = () => {
  uni.showModal({
    title: '关于我们',
    content: '柚子旅游CRM v1.0.0\n\n专为旅游行业打造的客户关系管理与财务管理系统',
    showCancel: false,
  })
}

const handleLogout = () => {
  uni.showModal({
    title: '确认退出',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        userStore.logout()
        uni.reLaunch({ url: '/pages/login/index' })
      }
    },
  })
}
</script>

<style lang="scss" scoped>
.header-card {
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  padding: 40rpx 32rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.user-avatar {
  width: 100rpx;
  height: 100rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48rpx;
  color: #ffffff;
  font-weight: 600;
}

.user-detail {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.user-name {
  font-size: 36rpx;
  font-weight: 600;
  color: #ffffff;
}

.user-role {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.edit-btn {
  padding: 12rpx 24rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 24rpx;
  
  text {
    font-size: 26rpx;
    color: #ffffff;
  }
}

.menu-section {
  background: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.menu-title {
  padding: 24rpx 32rpx 16rpx;
  font-size: 26rpx;
  color: #999999;
}

.menu-list {
  padding: 0 16rpx;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 24rpx 16rpx;
  border-bottom: 1rpx solid #f5f5f5;
  
  &:last-child {
    border-bottom: none;
  }

  &.logout {
    .menu-text {
      color: #f5222d;
    }
  }
}

.menu-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
}

.menu-text {
  flex: 1;
  font-size: 28rpx;
  color: #1f1f1f;
}

.menu-arrow {
  font-size: 36rpx;
  color: #cccccc;
}

.version-info {
  text-align: center;
  padding: 40rpx;
  
  text {
    font-size: 24rpx;
    color: #cccccc;
  }
}
</style>
