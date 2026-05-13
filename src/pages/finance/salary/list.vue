<template>
  <view class="container">
    <view class="header-card">
      <view class="header-title">工资管理</view>
      <view class="month-selector" @click="showMonthPicker = true">
        <text class="month-value">{{ selectedMonth }}</text>
        <text class="month-arrow">▼</text>
      </view>
    </view>

    <view class="summary-row">
      <view class="summary-card">
        <text class="summary-label">应发工资</text>
        <text class="summary-value">¥{{ formatNumber(totalSalary) }}</text>
      </view>
      <view class="summary-card">
        <text class="summary-label">提成总额</text>
        <text class="summary-value bonus">¥{{ formatNumber(totalCommission) }}</text>
      </view>
    </view>

    <view class="action-bar">
      <view class="action-btn" @click="handleCalculate">
        <text class="action-icon">🔢</text>
        <text>计算工资</text>
      </view>
      <view class="action-btn" @click="handleExport">
        <text class="action-icon">📊</text>
        <text>导出报表</text>
      </view>
    </view>

    <view class="salary-list">
      <view 
        class="salary-card" 
        v-for="salary in salaries" 
        :key="salary.id"
      >
        <view class="salary-header">
          <view class="employee-info">
            <view class="employee-avatar">
              <text>{{ salary.employeeName.charAt(0) }}</text>
            </view>
            <view class="employee-detail">
              <text class="employee-name">{{ salary.employeeName }}</text>
              <text class="salary-month">{{ salary.month }}月工资</text>
            </view>
          </view>
          <view class="salary-status" :class="salary.status">
            {{ getStatusLabel(salary.status) }}
          </view>
        </view>

        <view class="salary-body">
          <view class="salary-row">
            <text class="salary-label">基本工资</text>
            <text class="salary-value">¥{{ salary.baseSalary.toLocaleString() }}</text>
          </view>
          <view class="salary-row" v-if="salary.commission > 0">
            <text class="salary-label">提成</text>
            <text class="salary-value bonus">¥{{ salary.commission.toLocaleString() }}</text>
          </view>
          <view class="salary-row" v-if="salary.bonus">
            <text class="salary-label">奖金</text>
            <text class="salary-value bonus">¥{{ salary.bonus.toLocaleString() }}</text>
          </view>
          <view class="salary-row" v-if="salary.deduction">
            <text class="salary-label">扣款</text>
            <text class="salary-value deduction">-¥{{ salary.deduction.toLocaleString() }}</text>
          </view>
        </view>

        <view class="salary-footer">
          <text class="total-label">实发工资</text>
          <text class="total-value">¥{{ salary.total.toLocaleString() }}</text>
        </view>
      </view>
    </view>

    <picker mode="date" :value="selectedMonth" fields="month" @change="handleMonthChange" :show="showMonthPicker">
      <view v-if="showMonthPicker" class="picker-mask" @click="showMonthPicker = false"></view>
    </picker>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { api } from '@/api/mock'
import type { Salary } from '@/types'

const selectedMonth = ref('2026-04')
const showMonthPicker = ref(false)
const salaries = ref<Salary[]>([])

const totalSalary = computed(() => {
  return salaries.value.reduce((sum, s) => sum + s.total, 0)
})

const totalCommission = computed(() => {
  return salaries.value.reduce((sum, s) => sum + s.commission, 0)
})

const getStatusLabel = (status: string) => {
  const map: Record<string, string> = {
    calculated: '已计算',
    paid: '已发放',
    pending: '待发放',
  }
  return map[status] || status
}

const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toLocaleString()
}

const handleMonthChange = (e: any) => {
  selectedMonth.value = e.detail.value
  showMonthPicker.value = false
  api.salaries.calculate(selectedMonth.value).then(res => {
    if (res.code === 0 && res.data) {
      salaries.value = res.data
    }
  })
}

const handleCalculate = () => {
  uni.showLoading({ title: '计算中...' })
  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({ title: '计算完成', icon: 'success' })
  }, 1000)
}

const handleExport = () => {
  uni.showToast({ title: '导出功能开发中', icon: 'none' })
}

api.salaries.list().then(res => {
  if (res.code === 0 && res.data) {
    salaries.value = res.data
  }
})
</script>

<style lang="scss" scoped>
.header-card {
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  padding: 32rpx;
  border-radius: 0 0 32rpx 32rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.header-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #ffffff;
}

.month-selector {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 12rpx 20rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 24rpx;
}

.month-value {
  font-size: 26rpx;
  color: #ffffff;
}

.month-arrow {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.8);
}

.summary-row {
  display: flex;
  gap: 20rpx;
  padding: 0 20rpx;
  margin-bottom: 20rpx;
}

.summary-card {
  flex: 1;
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  text-align: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.summary-label {
  font-size: 26rpx;
  color: #999999;
  display: block;
  margin-bottom: 12rpx;
}

.summary-value {
  font-size: 40rpx;
  font-weight: 600;
  color: #1f1f1f;

  &.bonus {
    color: #52c41a;
  }
}

.action-bar {
  display: flex;
  gap: 20rpx;
  padding: 0 20rpx;
  margin-bottom: 20rpx;
}

.action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  padding: 24rpx;
  background: #ffffff;
  border-radius: 12rpx;
  font-size: 28rpx;
  color: #666666;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.action-icon {
  font-size: 32rpx;
}

.salary-list {
  padding: 0 20rpx;
}

.salary-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.salary-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.employee-info {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.employee-avatar {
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
}

.employee-detail {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.employee-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.salary-month {
  font-size: 24rpx;
  color: #999999;
}

.salary-status {
  font-size: 22rpx;
  padding: 8rpx 16rpx;
  border-radius: 16rpx;
  background: #fff7e6;
  color: #faad14;

  &.paid {
    background: #f6ffed;
    color: #52c41a;
  }

  &.pending {
    background: #fff1f0;
    color: #f5222d;
  }
}

.salary-body {
  padding: 16rpx 0;
  border-top: 1rpx solid #f5f5f5;
  border-bottom: 1rpx solid #f5f5f5;
}

.salary-row {
  display: flex;
  justify-content: space-between;
  padding: 12rpx 0;
}

.salary-label {
  font-size: 26rpx;
  color: #666666;
}

.salary-value {
  font-size: 26rpx;
  color: #1f1f1f;

  &.bonus {
    color: #52c41a;
  }

  &.deduction {
    color: #f5222d;
  }
}

.salary-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16rpx;
}

.total-label {
  font-size: 28rpx;
  color: #666666;
}

.total-value {
  font-size: 36rpx;
  font-weight: 600;
  color: #1890ff;
}

.picker-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
}
</style>
