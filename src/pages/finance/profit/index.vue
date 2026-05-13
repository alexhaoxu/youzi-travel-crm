<template>
  <view class="container">
    <view class="period-selector">
      <view 
        class="period-item" 
        :class="{ active: currentPeriod === 'month' }"
        @click="currentPeriod = 'month'"
      >
        本月
      </view>
      <view 
        class="period-item" 
        :class="{ active: currentPeriod === 'quarter' }"
        @click="currentPeriod = 'quarter'"
      >
        本季度
      </view>
      <view 
        class="period-item" 
        :class="{ active: currentPeriod === 'year' }"
        @click="currentPeriod = 'year'"
      >
        本年
      </view>
    </view>

    <view class="profit-card">
      <view class="profit-header">
        <text class="profit-title">{{ periodTitle }}</text>
        <text class="profit-date">{{ currentDate }}</text>
      </view>
      <view class="profit-value-wrap">
        <text class="profit-symbol">¥</text>
        <text class="profit-value">{{ formatNumber(profitData.profit) }}</text>
      </view>
      <view class="profit-trend" :class="profitData.trend >= 0 ? 'up' : 'down'">
        <text>{{ profitData.trend >= 0 ? '↑' : '↓' }} {{ Math.abs(profitData.trend) }}%</text>
      </view>
    </view>

    <view class="stats-row">
      <view class="stat-card">
        <text class="stat-icon">📥</text>
        <text class="stat-label">总收入</text>
        <text class="stat-value">¥{{ formatNumber(profitData.revenue) }}</text>
      </view>
      <view class="stat-card">
        <text class="stat-icon">📤</text>
        <text class="stat-label">总支出</text>
        <text class="stat-value">¥{{ formatNumber(profitData.expense) }}</text>
      </view>
    </view>

    <view class="chart-card">
      <view class="card-title">收支趋势</view>
      <view class="mini-chart">
        <view class="chart-bar-wrap" v-for="(item, index) in chartData" :key="index">
          <view 
            class="chart-bar income" 
            :style="{ height: item.income + '%' }"
          ></view>
          <view 
            class="chart-bar expense" 
            :style="{ height: item.expense + '%' }"
          ></view>
          <text class="chart-label">{{ item.label }}</text>
        </view>
      </view>
      <view class="chart-legend">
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

    <view class="detail-card">
      <view class="card-title">收入明细</view>
      <view class="detail-list">
        <view class="detail-item" v-for="item in incomeDetails" :key="item.category">
          <text class="detail-label">{{ item.category }}</text>
          <text class="detail-value">¥{{ item.amount.toLocaleString() }}</text>
        </view>
      </view>
    </view>

    <view class="detail-card">
      <view class="card-title">支出明细</view>
      <view class="detail-list">
        <view class="detail-item" v-for="item in expenseDetails" :key="item.category">
          <text class="detail-label">{{ item.category }}</text>
          <text class="detail-value">¥{{ item.amount.toLocaleString() }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const currentPeriod = ref('month')

const profitData = ref({
  profit: 125000,
  revenue: 285000,
  expense: 160000,
  trend: 12.5,
})

const chartData = [
  { label: '1月', income: 80, expense: 60 },
  { label: '2月', income: 70, expense: 55 },
  { label: '3月', income: 90, expense: 65 },
  { label: '4月', income: 85, expense: 70 },
  { label: '5月', income: 100, expense: 75 },
]

const incomeDetails = [
  { category: '销售收入', amount: 125000 },
  { category: '服务收入', amount: 100000 },
  { category: '佣金收入', amount: 35000 },
  { category: '其他收入', amount: 25000 },
]

const expenseDetails = [
  { category: '工资支出', amount: 60000 },
  { category: '房租水电', amount: 25000 },
  { category: '办公费用', amount: 15000 },
  { category: '差旅费', amount: 20000 },
  { category: '其他支出', amount: 40000 },
]

const currentDate = computed(() => {
  const now = new Date()
  return `${now.getFullYear()}年${now.getMonth() + 1}月`
})

const periodTitle = computed(() => {
  const map: Record<string, string> = {
    month: '本月利润',
    quarter: '本季度利润',
    year: '本年利润',
  }
  return map[currentPeriod.value]
})

const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toLocaleString()
}
</script>

<style lang="scss" scoped>
.period-selector {
  display: flex;
  background: #ffffff;
  border-radius: 12rpx;
  padding: 8rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.period-item {
  flex: 1;
  padding: 20rpx;
  text-align: center;
  font-size: 28rpx;
  color: #666666;
  border-radius: 8rpx;
  
  &.active {
    background: #1890ff;
    color: #ffffff;
  }
}

.profit-card {
  background: linear-gradient(135deg, #52c41a 0%, #389e0d 100%);
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 20rpx;
  text-align: center;
}

.profit-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.profit-title {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
}

.profit-date {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.6);
}

.profit-value-wrap {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 8rpx;
}

.profit-symbol {
  font-size: 40rpx;
  color: #ffffff;
  font-weight: 600;
}

.profit-value {
  font-size: 72rpx;
  font-weight: 700;
  color: #ffffff;
}

.profit-trend {
  font-size: 26rpx;
  margin-top: 12rpx;
  
  &.up {
    color: #95de64;
  }
  
  &.down {
    color: #ff7875;
  }
}

.stats-row {
  display: flex;
  gap: 20rpx;
  margin-bottom: 20rpx;
}

.stat-card {
  flex: 1;
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.stat-icon {
  font-size: 40rpx;
}

.stat-label {
  font-size: 26rpx;
  color: #999999;
}

.stat-value {
  font-size: 36rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.chart-card, .detail-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.card-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #1f1f1f;
  margin-bottom: 20rpx;
}

.mini-chart {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 200rpx;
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
  width: 24rpx;
  border-radius: 4rpx 4rpx 0 0;
  margin-top: 4rpx;
  
  &.income {
    background: #52c41a;
  }
  
  &.expense {
    background: #ff7875;
    margin-top: -4rpx;
  }
}

.chart-label {
  font-size: 20rpx;
  color: #999999;
}

.chart-legend {
  display: flex;
  justify-content: center;
  gap: 32rpx;
  margin-top: 20rpx;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
  font-size: 24rpx;
  color: #666666;
}

.legend-dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 4rpx;
  
  &.income {
    background: #52c41a;
  }
  
  &.expense {
    background: #ff7875;
  }
}

.detail-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  padding: 12rpx 0;
  border-bottom: 1rpx solid #f5f5f5;
  
  &:last-child {
    border-bottom: none;
  }
}

.detail-label {
  font-size: 26rpx;
  color: #666666;
}

.detail-value {
  font-size: 26rpx;
  color: #1f1f1f;
  font-weight: 500;
}
</style>
