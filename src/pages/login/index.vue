<template>
  <view class="login-container">
    <view class="logo-section">
      <view class="logo">
        <text>🧳</text>
      </view>
      <text class="app-name">柚子旅游CRM</text>
      <text class="app-desc">专业的旅游行业客户管理系统</text>
    </view>

    <view class="login-card">
      <view class="login-btn dingtalk" @click="handleDingtalkLogin">
        <text class="btn-icon">📱</text>
        <text class="btn-text">钉钉扫码登录</text>
      </view>

      <view class="login-btn quick" @click="handleQuickLogin">
        <text class="btn-icon">⚡</text>
        <text class="btn-text">快捷登录（测试）</text>
      </view>
    </view>

    <view class="tips">
      <text>仅企业内部员工可访问</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { api } from '@/api/mock'

const userStore = useUserStore()

const handleDingtalkLogin = () => {
  uni.showToast({ title: '正在跳转钉钉登录...', icon: 'loading' })
  setTimeout(() => {
    uni.showToast({ title: '登录成功', icon: 'success' })
    handleLoginSuccess({ id: '1', name: '测试用户', department: '销售部', position: '销售经理' })
  }, 1500)
}

const handleQuickLogin = () => {
  api.employees.list().then(res => {
    if (res.code === 0 && res.data && res.data.length > 0) {
      const employee = res.data[0]
      handleLoginSuccess({
        id: employee.id,
        name: employee.name,
        phone: employee.phone,
        department: employee.department,
        position: employee.position,
      })
    }
  })
}

const handleLoginSuccess = (userInfo: any) => {
  userStore.login(userInfo)
  uni.switchTab({ url: '/pages/index/index' })
}

onMounted(() => {
  userStore.initUser()
  if (userStore.user) {
    uni.switchTab({ url: '/pages/index/index' })
  }
})
</script>

<style lang="scss" scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(180deg, #1890ff 0%, #096dd9 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 100rpx 40rpx;
}

.logo-section {
  text-align: center;
  margin-bottom: 80rpx;
}

.logo {
  width: 160rpx;
  height: 160rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 30rpx;
  font-size: 80rpx;
}

.app-name {
  display: block;
  font-size: 44rpx;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 12rpx;
}

.app-desc {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.login-card {
  width: 100%;
  background: #ffffff;
  border-radius: 24rpx;
  padding: 40rpx;
  box-shadow: 0 12rpx 48rpx rgba(0, 0, 0, 0.15);
}

.login-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16rpx;
  padding: 28rpx;
  border-radius: 48rpx;
  margin-bottom: 20rpx;
  
  &:last-child {
    margin-bottom: 0;
  }

  &.dingtalk {
    background: linear-gradient(135deg, #27B8D9 0%, #1A9CD9 100%);
  }

  &.quick {
    background: #f5f5f5;
    border: 2rpx solid #e8e8e8;

    .btn-text {
      color: #666666;
    }
  }
}

.btn-icon {
  font-size: 36rpx;
}

.btn-text {
  font-size: 30rpx;
  font-weight: 500;
  color: #ffffff;
}

.tips {
  margin-top: 40rpx;
  text-align: center;
  
  text {
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.7);
  }
}
</style>
