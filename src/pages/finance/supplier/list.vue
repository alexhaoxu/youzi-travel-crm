<template>
  <view class="container">
    <view class="summary-card">
      <view class="summary-header">
        <text class="summary-title">供应商结算</text>
        <text class="summary-count">共 {{ suppliers.length }} 家</text>
      </view>
      <view class="summary-stats">
        <view class="stat-item">
          <text class="stat-value">¥{{ formatNumber(totalUnpaid) }}</text>
          <text class="stat-label">待结算</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ dueCount }}</text>
          <text class="stat-label">即将到期</text>
        </view>
      </view>
    </view>

    <view class="tabs">
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'bills' }"
        @click="currentTab = 'bills'"
      >
        待结算账单
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'suppliers' }"
        @click="currentTab = 'suppliers'"
      >
        供应商管理
      </view>
    </view>

    <view v-if="currentTab === 'bills'" class="bill-list">
      <view 
        class="bill-card" 
        v-for="bill in supplierBills" 
        :key="bill.id"
      >
        <view class="bill-header">
          <text class="bill-supplier">{{ bill.supplierName }}</text>
          <view class="bill-status" :class="bill.status">
            {{ getStatusLabel(bill.status) }}
          </view>
        </view>
        
        <view class="bill-body">
          <view class="bill-amount">
            <text class="amount-label">应付金额</text>
            <text class="amount-value">¥{{ bill.amount.toLocaleString() }}</text>
          </view>
          <view class="bill-due">
            <text class="due-label">到期日期</text>
            <text class="due-value" :class="{ overdue: isOverdue(bill.dueDate) }">
              {{ bill.dueDate }}
            </text>
          </view>
        </view>

        <view class="bill-footer">
          <text class="paid-info">已付: ¥{{ bill.paidAmount.toLocaleString() }}</text>
          <view class="bill-actions">
            <view class="action-btn" @click="handlePay(bill)">
              <text>结算</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view v-else class="supplier-list">
      <view 
        class="supplier-card" 
        v-for="supplier in suppliers" 
        :key="supplier.id"
      >
        <view class="supplier-header">
          <view class="supplier-info">
            <text class="supplier-name">{{ supplier.name }}</text>
            <text class="supplier-contact">{{ supplier.contact }} {{ supplier.phone }}</text>
          </view>
          <view class="supplier-status" :class="supplier.status">
            {{ supplier.status === 'active' ? '合作中' : '已停用' }}
          </view>
        </view>
        
        <view class="supplier-body" v-if="supplier.bankAccount">
          <text class="bank-info">开户行: {{ supplier.bankAccount }}</text>
        </view>

        <view class="supplier-footer">
          <text class="create-time">创建于 {{ supplier.createdAt }}</text>
          <view class="supplier-actions">
            <view class="action-btn" @click="handleEdit(supplier)">
              <text>编辑</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view class="add-btn" @click="handleAdd">
      <text class="add-icon">+</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { api } from '@/api/mock'
import type { Supplier, SupplierBill } from '@/types'

const currentTab = ref('bills')
const suppliers = ref<Supplier[]>([])
const supplierBills = ref<SupplierBill[]>([])

const totalUnpaid = computed(() => {
  return supplierBills.value
    .filter(b => b.status !== 'paid')
    .reduce((sum, b) => sum + (b.amount - b.paidAmount), 0)
})

const dueCount = computed(() => {
  const now = new Date()
  return supplierBills.value.filter(b => {
    const dueDate = new Date(b.dueDate)
    const diffDays = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diffDays >= 0 && diffDays <= 7 && b.status !== 'paid'
  }).length
})

const getStatusLabel = (status: string) => {
  const map: Record<string, string> = {
    unpaid: '未支付',
    partial: '部分支付',
    paid: '已付清',
  }
  return map[status] || status
}

const isOverdue = (date: string) => {
  return new Date(date) < new Date()
}

const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toLocaleString()
}

const handlePay = (bill: SupplierBill) => {
  uni.showModal({
    title: '确认结算',
    content: `确认支付 ${bill.supplierName} 的账单 ¥${(bill.amount - bill.paidAmount).toLocaleString()}？`,
    success: (res) => {
      if (res.confirm) {
        api.supplierBills.pay(bill.id, bill.amount - bill.paidAmount).then(() => {
          uni.showToast({ title: '结算成功', icon: 'success' })
        })
      }
    }
  })
}

const handleEdit = (supplier: Supplier) => {
  uni.showToast({ title: `编辑供应商: ${supplier.name}`, icon: 'none' })
}

const handleAdd = () => {
  if (currentTab.value === 'suppliers') {
    uni.showToast({ title: '新增供应商', icon: 'none' })
  } else {
    uni.showToast({ title: '新增账单', icon: 'none' })
  }
}

api.suppliers.list().then(res => {
  if (res.code === 0 && res.data) {
    suppliers.value = res.data
  }
})

api.supplierBills.list().then(res => {
  if (res.code === 0 && res.data) {
    supplierBills.value = res.data
  }
})
</script>

<style lang="scss" scoped>
.summary-card {
  background: linear-gradient(135deg, #faad14 0%, #d48806 100%);
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 20rpx;
}

.summary-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.summary-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #ffffff;
}

.summary-count {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.summary-stats {
  display: flex;
  justify-content: space-around;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
}

.stat-value {
  font-size: 44rpx;
  font-weight: 700;
  color: #ffffff;
}

.stat-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

.stat-divider {
  width: 2rpx;
  height: 60rpx;
  background: rgba(255, 255, 255, 0.3);
  margin: auto 0;
}

.tabs {
  display: flex;
  background: #ffffff;
  border-radius: 12rpx;
  padding: 8rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.tab-item {
  flex: 1;
  padding: 20rpx;
  text-align: center;
  font-size: 28rpx;
  color: #666666;
  border-radius: 8rpx;
  
  &.active {
    background: #faad14;
    color: #ffffff;
  }
}

.bill-list, .supplier-list {
  padding-bottom: 120rpx;
}

.bill-card, .supplier-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.bill-header, .supplier-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16rpx;
}

.bill-supplier, .supplier-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.supplier-contact {
  font-size: 24rpx;
  color: #999999;
  margin-top: 8rpx;
}

.bill-status {
  font-size: 22rpx;
  padding: 8rpx 16rpx;
  border-radius: 16rpx;
  background: #fff1f0;
  color: #f5222d;

  &.partial {
    background: #fff7e6;
    color: #faad14;
  }

  &.paid {
    background: #f6ffed;
    color: #52c41a;
  }
}

.supplier-status {
  font-size: 22rpx;
  padding: 8rpx 16rpx;
  border-radius: 16rpx;
  background: #f6ffed;
  color: #52c41a;

  &.inactive {
    background: #f5f5f5;
    color: #999999;
  }
}

.bill-body {
  padding: 16rpx 0;
  border-top: 1rpx solid #f5f5f5;
  border-bottom: 1rpx solid #f5f5f5;
}

.bill-amount, .bill-due {
  display: flex;
  justify-content: space-between;
  padding: 12rpx 0;
}

.amount-label, .due-label {
  font-size: 26rpx;
  color: #999999;
}

.amount-value {
  font-size: 36rpx;
  font-weight: 600;
  color: #f5222d;
}

.due-value {
  font-size: 26rpx;
  color: #1f1f1f;

  &.overdue {
    color: #f5222d;
  }
}

.supplier-body {
  padding: 16rpx 0;
  border-top: 1rpx solid #f5f5f5;
  border-bottom: 1rpx solid #f5f5f5;
}

.bank-info {
  font-size: 26rpx;
  color: #666666;
}

.bill-footer, .supplier-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16rpx;
}

.paid-info {
  font-size: 24rpx;
  color: #999999;
}

.create-time {
  font-size: 22rpx;
  color: #cccccc;
}

.bill-actions, .supplier-actions {
  display: flex;
  gap: 16rpx;
}

.action-btn {
  padding: 12rpx 24rpx;
  background: #1890ff;
  border-radius: 24rpx;
  font-size: 26rpx;
  color: #ffffff;

  &.secondary {
    background: #f5f5f5;
    color: #666666;
  }
}

.add-btn {
  position: fixed;
  right: 40rpx;
  bottom: 180rpx;
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #faad14 0%, #d48806 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(250, 173, 20, 0.4);
}

.add-icon {
  font-size: 56rpx;
  color: #ffffff;
  font-weight: 300;
}
</style>
