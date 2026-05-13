<template>
  <view class="container">
    <view class="header-card">
      <view class="header-title">数据报表</view>
      <view class="period-selector" @click="showPeriodPicker = true">
        <text class="period-value">{{ periodOptions.find(p => p.value === currentPeriod)?.label }}</text>
        <text class="period-arrow">▼</text>
      </view>
    </view>

    <view class="stats-grid">
      <view class="stat-card">
        <text class="stat-icon">👥</text>
        <text class="stat-label">客户总数</text>
        <text class="stat-value">{{ stats.totalCustomers }}</text>
        <view class="stat-trend up">
          <text>↑ 12%</text>
        </view>
      </view>
      <view class="stat-card">
        <text class="stat-icon">🎯</text>
        <text class="stat-label">本月新增</text>
        <text class="stat-value">{{ stats.newCustomers }}</text>
        <view class="stat-trend up">
          <text>↑ 8%</text>
        </view>
      </view>
      <view class="stat-card">
        <text class="stat-icon">💰</text>
        <text class="stat-label">本月收入</text>
        <text class="stat-value">¥{{ formatNumber(stats.totalRevenue) }}</text>
        <view class="stat-trend up">
          <text>↑ 15%</text>
        </view>
      </view>
      <view class="stat-card">
        <text class="stat-icon">📈</text>
        <text class="stat-label">本月利润</text>
        <text class="stat-value">¥{{ formatNumber(stats.monthlyProfit) }}</text>
        <view class="stat-trend up">
          <text>↑ 18%</text>
        </view>
      </view>
    </view>

    <view class="chart-card">
      <view class="card-header">
        <text class="card-title">收入趋势</text>
        <text class="card-subtitle">近6个月</text>
      </view>
      <view class="mini-chart">
        <view class="chart-bar-wrap" v-for="(item, index) in revenueChart" :key="index">
          <view 
            class="chart-bar" 
            :style="{ height: item.value + '%' }"
          ></view>
          <text class="chart-label">{{ item.month }}</text>
        </view>
      </view>
    </view>

    <view class="chart-card">
      <view class="card-header">
        <text class="card-title">客户来源分布</text>
      </view>
      <view class="pie-chart-wrap">
        <view class="pie-chart">
          <view class="pie-slice slice1"></view>
          <view class="pie-slice slice2"></view>
          <view class="pie-slice slice3"></view>
          <view class="pie-slice slice4"></view>
          <view class="pie-center">
            <text class="pie-total">{{ sourceData.reduce((sum, s) => sum + s.value, 0) }}%</text>
          </view>
        </view>
        <view class="pie-legend">
          <view class="legend-item" v-for="item in sourceData" :key="item.name">
            <view class="legend-dot" :class="item.color"></view>
            <text class="legend-name">{{ item.name }}</text>
            <text class="legend-value">{{ item.value }}%</text>
          </view>
        </view>
      </view>
    </view>

    <view class="chart-card">
      <view class="card-header">
        <text class="card-title">收支对比</text>
      </view>
      <view class="compare-chart">
        <view class="compare-item" v-for="(item, index) in compareData" :key="index">
          <text class="compare-label">{{ item.month }}</text>
          <view class="compare-bars">
            <view class="compare-bar income" :style="{ height: item.income + '%' }">
              <text class="bar-value">¥{{ formatNumber(item.incomeVal) }}</text>
            </view>
            <view class="compare-bar expense" :style="{ height: item.expense + '%' }">
              <text class="bar-value">¥{{ formatNumber(item.expenseVal) }}</text>
            </view>
          </view>
        </view>
      </view>
      <view class="compare-legend">
        <view class="legend-item">
          <view class="legend-dot income"></view>
          <text>收入</text>
        </view>
        <view class="legend-item">
          <view class="legend-dot expense"></view>
          <text>支出</text>
        </view>
      </view>
    </view>

    <picker mode="selector" :range="periodOptions.map(p => p.label)" :value="periodIndex" @change="handlePeriodChange" :show="showPeriodPicker">
      <view v-if="showPeriodPicker" class="picker-mask" @click="showPeriodPicker = false"></view>
    </picker>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { api } from '@/api/mock'
import type { DashboardStats } from '@/types'

const currentPeriod = ref('month')
const showPeriodPicker = ref(false)
const stats = ref<DashboardStats>({
  totalCustomers: 0,
  newCustomers: 0,
  totalRevenue: 0,
  pendingPayments: 0,
  pendingBills: 0,
  monthlyProfit: 0,
})

const periodOptions = [
  { value: 'week', label: '本周' },
  { value: 'month', label: '本月' },
  { value: 'quarter', label: '本季度' },
  { value: 'year', label: '本年' },
]

const periodIndex = computed(() => {
  return periodOptions.findIndex(p => p.value === currentPeriod.value)
})

const revenueChart = [
  { month: '1月', value: 60 },
  { month: '2月', value: 75 },
  { month: '3月', value: 55 },
  { month: '4月', value: 85 },
  { month: '5月', value: 90 },
  { month: '6月', value: 100 },
]

const sourceData = [
  { name: '官网', value: 35, color: 'color1' },
  { name: '转介绍', value: 28, color: 'color2' },
  { name: '展会', value: 20, color: 'color3' },
  { name: '其他', value: 17, color: 'color4' },
]

const compareData = [
  { month: '1月', income: 70, expense: 50, incomeVal: 80000, expenseVal: 60000 },
  { month: '2月', income: 75, expense: 55, incomeVal: 90000, expenseVal: 65000 },
  { month: '3月', income: 80, expense: 60, incomeVal: 100000, expenseVal: 70000 },
  { month: '4月', income: 85, expense: 65, incomeVal: 110000, expenseVal: 75000 },
  { month: '5月', income: 100, expense: 70, incomeVal: 130000, expenseVal: 80000 },
]

const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toLocaleString()
}

const handlePeriodChange = (e: any) => {
  currentPeriod.value = periodOptions[e.detail.value].value
  showPeriodPicker.value = false
}

onMounted(() => {
  api.dashboard.stats().then(res => {
    if (res.code === 0 && res.data) {
      stats.value = res.data
    }
  })
})
</script>

<style lang="scss" scoped>
.header-card {
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  padding: 32rpx;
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

.period-selector {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 12rpx 20rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 24rpx;
}

.period-value {
  font-size: 26rpx;
  color: #ffffff;
}

.period-arrow {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.8);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16rpx;
  margin-bottom: 20rpx;
}

.stat-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  text-align: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.stat-icon {
  font-size: 40rpx;
  margin-bottom: 12rpx;
}

.stat-label {
  font-size: 24rpx;
  color: #999999;
  display: block;
  margin-bottom: 8rpx;
}

.stat-value {
  font-size: 40rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.stat-trend {
  font-size: 22rpx;
  margin-top: 8rpx;
  
  &.up {
    color: #52c41a;
  }
  
  &.down {
    color: #f5222d;
  }
}

.chart-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.card-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.card-subtitle {
  font-size: 24rpx;
  color: #999999;
}

.mini-chart {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 240rpx;
  padding: 0 10rpx;
}

.chart-bar-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  height: 100%;
  justify-content: flex-end;
  gap: 12rpx;
}

.chart-bar {
  width: 32rpx;
  background: linear-gradient(180deg, #1890ff 0%, #096dd9 100%);
  border-radius: 4rpx 4rpx 0 0;
  min-height: 8rpx;
}

.chart-label {
  font-size: 22rpx;
  color: #999999;
}

.pie-chart-wrap {
  display: flex;
  align-items: center;
  gap: 40rpx;
}

.pie-chart {
  width: 200rpx;
  height: 200rpx;
  border-radius: 50%;
  background: conic-gradient(
    #1890ff 0deg 126deg,
    #52c41a 126deg 226.8deg,
    #faad14 226.8deg 302.4deg,
    #f5222d 302.4deg 360deg
  );
  position: relative;
}

.pie-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100rpx;
  height: 100rpx;
  background: #ffffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pie-total {
  font-size: 24rpx;
  font-weight: 600;
  color: #666666;
}

.pie-legend {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.legend-dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 4rpx;
  
  &.color1 {
    background: #1890ff;
  }
  
  &.color2 {
    background: #52c41a;
  }
  
  &.color3 {
    background: #faad14;
  }
  
  &.color4 {
    background: #f5222d;
  }
  
  &.income {
    background: #52c41a;
  }
  
  &.expense {
    background: #ff7875;
  }
}

.legend-name {
  flex: 1;
  font-size: 26rpx;
  color: #666666;
}

.legend-value {
  font-size: 26rpx;
  font-weight: 500;
  color: #1f1f1f;
}

.compare-chart {
  display: flex;
  justify-content: space-between;
  height: 300rpx;
  padding: 0 10rpx;
}

.compare-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  height: 100%;
  justify-content: flex-end;
  gap: 12rpx;
}

.compare-label {
  font-size: 22rpx;
  color: #999999;
}

.compare-bars {
  display: flex;
  gap: 8rpx;
  height: calc(100% - 40rpx);
  align-items: flex-end;
}

.compare-bar {
  width: 24rpx;
  border-radius: 4rpx 4rpx 0 0;
  position: relative;
  
  &.income {
    background: linear-gradient(180deg, #52c41a 0%, #389e0d 100%);
  }
  
  &.expense {
    background: linear-gradient(180deg, #ff7875 0%, #ff4d4f 100%);
  }
}

.bar-value {
  position: absolute;
  top: -36rpx;
  left: 50%;
  transform: translateX(-50%);
  font-size: 18rpx;
  color: #666666;
  white-space: nowrap;
}

.compare-legend {
  display: flex;
  justify-content: center;
  gap: 40rpx;
  margin-top: 24rpx;
  padding-top: 24rpx;
  border-top: 1rpx solid #f5f5f5;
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
