<template>
  <view class="container">
    <view class="header">
      <view class="header-content">
        <view class="greeting">
          <text class="greeting-text">您好，{{ userName }}</text>
          <text class="date-text">{{ currentDate }}</text>
        </view>
        <view class="avatar">
          <text class="avatar-icon">👤</text>
        </view>
      </view>
    </view>

    <view class="stats-grid">
      <view class="stat-card" v-for="stat in statsList" :key="stat.key" @click="handleStatClick(stat.key)">
        <view class="stat-icon" :class="stat.color">
          <text>{{ stat.icon }}</text>
        </view>
        <view class="stat-info">
          <text class="stat-value">{{ formatNumber(stat.value) }}</text>
          <text class="stat-label">{{ stat.label }}</text>
        </view>
      </view>
    </view>

    <view class="section">
      <view class="section-header">
        <text class="section-title">快捷操作</text>
      </view>
      <view class="quick-actions">
        <view class="action-item" v-for="action in quickActions" :key="action.key" @click="handleActionClick(action.key)">
          <view class="action-icon" :class="action.color">
            <text>{{ action.icon }}</text>
          </view>
          <text class="action-text">{{ action.label }}</text>
        </view>
      </view>
    </view>

    <view class="section">
      <view class="section-header">
        <text class="section-title">待办事项</text>
        <text class="section-more" @click="goTo('/pages/crm/lead/list')">查看全部</text>
      </view>
      <view class="todo-list">
        <view class="todo-item" v-for="todo in todoList" :key="todo.id" @click="handleTodoClick(todo)">
          <view class="todo-dot" :class="todo.priority"></view>
          <view class="todo-content">
            <text class="todo-title">{{ todo.title }}</text>
            <text class="todo-meta">{{ todo.meta }}</text>
          </view>
          <text class="todo-arrow">›</text>
        </view>
      </view>
    </view>

    <view class="section">
      <view class="section-header">
        <text class="section-title">最近客户</text>
        <text class="section-more" @click="goTo('/pages/crm/customer/list')">查看全部</text>
      </view>
      <view class="customer-list">
        <view class="customer-item" v-for="customer in recentCustomers" :key="customer.id" @click="goTo(`/pages/crm/customer/detail?id=${customer.id}`)">
          <view class="customer-avatar">
            <text>{{ customer.name.charAt(0) }}</text>
          </view>
          <view class="customer-info">
            <text class="customer-name">{{ customer.name }}</text>
            <text class="customer-company">{{ customer.company }}</text>
          </view>
          <view class="customer-status" :class="customer.status">
            {{ getStatusText(customer.status) }}
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { api } from '@/api/mock'
import { useUserStore } from '@/stores/user'
import type { Customer, DashboardStats } from '@/types'

const userStore = useUserStore()
const currentDate = ref('')
const stats = ref<DashboardStats | null>(null)
const recentCustomers = ref<Customer[]>([])

const userName = computed(() => userStore.user?.name || '用户')

const statsList = ref([
  { key: 'revenue', label: '本月收入', value: 0, icon: '💰', color: 'text-success' },
  { key: 'profit', label: '本月利润', value: 0, icon: '📈', color: 'text-primary' },
  { key: 'customers', label: '客户总数', value: 0, icon: '👥', color: 'text-warning' },
  { key: 'pending', label: '待收款', value: 0, icon: '💴', color: 'text-danger' },
])

const quickActions = [
  { key: 'add_customer', label: '新增客户', icon: '➕', color: 'bg-primary' },
  { key: 'add_lead', label: '新增线索', icon: '🎯', color: 'bg-success' },
  { key: 'add_scenic', label: '景区资源', icon: '🏞️', color: 'bg-warning' },
  { key: 'add_hotel', label: '酒店资源', icon: '🏨', color: 'bg-danger' },
]

const todoList = [
  { id: '1', title: '跟进北京科技有限公司', meta: '今日 14:00', priority: 'high' },
  { id: '2', title: '审核销售B的提成', meta: '待处理', priority: 'medium' },
  { id: '3', title: '确认云南地接社结算', meta: '5月20日到期', priority: 'high' },
]

const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toLocaleString()
}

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

const goTo = (url: string) => {
  uni.navigateTo({ url })
}

const handleStatClick = (key: string) => {
  if (key === 'revenue' || key === 'profit') {
    goTo('/pages/statistics/index')
  } else if (key === 'customers') {
    goTo('/pages/crm/customer/list')
  } else if (key === 'pending') {
    goTo('/pages/finance/customer-pay/list')
  }
}

const handleActionClick = (key: string) => {
  const urlMap: Record<string, string> = {
    add_customer: '/pages/crm/customer/add',
    add_lead: '/pages/crm/lead/list',
    add_scenic: '/pages/resource/scenic/list',
    add_hotel: '/pages/resource/hotel/list',
    add_accounting: '/pages/finance/accounting/add',
    add_contract: '/pages/crm/contract/list',
  }
  goTo(urlMap[key] || '/pages/index/index')
}

const handleTodoClick = (todo: { id: string }) => {
  goTo('/pages/crm/lead/list')
}

onMounted(() => {
  const now = new Date()
  currentDate.value = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`

  api.dashboard.stats().then(res => {
    if (res.code === 0 && res.data) {
      stats.value = res.data
      statsList.value[0].value = res.data.totalRevenue
      statsList.value[1].value = res.data.monthlyProfit
      statsList.value[2].value = res.data.totalCustomers
      statsList.value[3].value = res.data.pendingPayments
    }
  })

  api.customers.list().then(res => {
    if (res.code === 0 && res.data) {
      recentCustomers.value = res.data.slice(0, 4)
    }
  })
})
</script>

<style lang="scss" scoped>
.header {
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  padding: 60rpx 30rpx 40rpx;
  border-radius: 0 0 32rpx 32rpx;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.greeting {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.greeting-text {
  font-size: 36rpx;
  font-weight: 600;
  color: #ffffff;
}

.date-text {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.avatar {
  width: 80rpx;
  height: 80rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-icon {
  font-size: 40rpx;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
  margin-top: -30rpx;
  padding: 0 20rpx;
}

.stat-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
  gap: 20rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.stat-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36rpx;
  background: #f6ffed;

  &.text-primary {
    background: #e6f7ff;
  }

  &.text-warning {
    background: #fff7e6;
  }

  &.text-danger {
    background: #fff1f0;
  }
}

.stat-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4rpx;
}

.stat-value {
  font-size: 36rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.stat-label {
  font-size: 24rpx;
  color: #999999;
}

.section {
  padding: 0 20rpx;
  margin-top: 30rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.section-more {
  font-size: 26rpx;
  color: #1890ff;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20rpx;
}

.action-item {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx 16rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
}

.action-icon {
  width: 72rpx;
  height: 72rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  background: #1890ff;

  &.bg-success {
    background: #52c41a;
  }

  &.bg-warning {
    background: #faad14;
  }

  &.bg-danger {
    background: #f5222d;
  }
}

.action-text {
  font-size: 24rpx;
  color: #666666;
}

.todo-list {
  background: #ffffff;
  border-radius: 16rpx;
  overflow: hidden;
}

.todo-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
  border-bottom: 1rpx solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }
}

.todo-dot {
  width: 12rpx;
  height: 12rpx;
  border-radius: 50%;
  margin-right: 20rpx;
  background: #f5222d;

  &.medium {
    background: #faad14;
  }

  &.low {
    background: #52c41a;
  }
}

.todo-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.todo-title {
  font-size: 28rpx;
  color: #1f1f1f;
}

.todo-meta {
  font-size: 24rpx;
  color: #999999;
}

.todo-arrow {
  font-size: 36rpx;
  color: #cccccc;
}

.customer-list {
  background: #ffffff;
  border-radius: 16rpx;
  overflow: hidden;
}

.customer-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
  border-bottom: 1rpx solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }
}

.customer-avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #ffffff;
  font-weight: 600;
  margin-right: 20rpx;
}

.customer-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.customer-name {
  font-size: 28rpx;
  color: #1f1f1f;
}

.customer-company {
  font-size: 24rpx;
  color: #999999;
}

.customer-status {
  font-size: 22rpx;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
  background: #f6ffed;
  color: #52c41a;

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
</style>
