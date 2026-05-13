<template>
  <view class="container">
    <view class="tab-bar">
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'all' }"
        @click="currentTab = 'all'"
      >
        全部
        <text class="tab-count">{{ allLeads.length }}</text>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'new' }"
        @click="currentTab = 'new'"
      >
        新线索
        <text class="tab-count">{{ newLeads.length }}</text>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'assigned' }"
        @click="currentTab = 'assigned'"
      >
        已分配
        <text class="tab-count">{{ assignedLeads.length }}</text>
      </view>
    </view>

    <view class="lead-list">
      <view 
        class="lead-card" 
        v-for="lead in filteredLeads" 
        :key="lead.id"
        @click="handleLeadClick(lead)"
      >
        <view class="lead-header">
          <view class="lead-info">
            <text class="lead-name">{{ lead.name }}</text>
            <text class="lead-phone">{{ lead.phone }}</text>
          </view>
          <view class="lead-status" :class="lead.status">
            {{ getStatusLabel(lead.status) }}
          </view>
        </view>
        
        <view class="lead-body">
          <view class="lead-meta">
            <view class="meta-item">
              <text class="meta-icon">📌</text>
              <text class="meta-text">{{ lead.source }}</text>
            </view>
            <view class="meta-item" v-if="lead.product">
              <text class="meta-icon">🎯</text>
              <text class="meta-text">{{ lead.product }}</text>
            </view>
          </view>
          <view class="lead-budget" v-if="lead.budget">
            <text class="budget-label">预算：</text>
            <text class="budget-value">¥{{ lead.budget.toLocaleString() }}</text>
          </view>
        </view>

        <view class="lead-footer">
          <view class="assignee" v-if="lead.assigneeName">
            <text class="assignee-label">负责人：</text>
            <text class="assignee-name">{{ lead.assigneeName }}</text>
          </view>
          <text class="lead-time">{{ lead.createdAt }}</text>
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
import type { Lead } from '@/types'

const currentTab = ref('all')
const leads = ref<Lead[]>([])

const allLeads = computed(() => leads.value)
const newLeads = computed(() => leads.value.filter(l => l.status === 'new'))
const assignedLeads = computed(() => leads.value.filter(l => l.status === 'assigned'))

const filteredLeads = computed(() => {
  if (currentTab.value === 'new') return newLeads.value
  if (currentTab.value === 'assigned') return assignedLeads.value
  return allLeads.value
})

const getStatusLabel = (status: string) => {
  const map: Record<string, string> = {
    new: '新线索',
    assigned: '已分配',
    contacted: '已联系',
    qualified: '已确认',
    converted: '已转化',
    rejected: '已拒绝',
  }
  return map[status] || status
}

const handleLeadClick = (lead: Lead) => {
  uni.showActionSheet({
    itemList: ['分配给我', '标记为已联系', '转化为客户', '删除'],
    success: (res) => {
      const actions = ['分配', '联系', '转化', '删除']
      uni.showToast({ title: `${actions[res.tapIndex]} ${lead.name}`, icon: 'none' })
    }
  })
}

const handleAdd = () => {
  uni.showModal({
    title: '新增线索',
    editable: true,
    placeholderText: '请输入线索名称',
    success: (res) => {
      if (res.confirm && res.content) {
        api.leads.create({
          name: res.content,
          phone: '',
          source: '手动录入',
          status: 'new',
        }).then(() => {
          uni.showToast({ title: '新增成功', icon: 'success' })
        })
      }
    }
  })
}

api.leads.list().then(res => {
  if (res.code === 0 && res.data) {
    leads.value = res.data
  }
})
</script>

<style lang="scss" scoped>
.tab-bar {
  display: flex;
  background: #ffffff;
  padding: 20rpx;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.tab-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  font-size: 28rpx;
  color: #666666;
  padding: 16rpx 0;
  border-radius: 32rpx;
  
  &.active {
    background: #1890ff;
    color: #ffffff;
    
    .tab-count {
      background: rgba(255, 255, 255, 0.3);
      color: #ffffff;
    }
  }
}

.tab-count {
  font-size: 22rpx;
  padding: 4rpx 12rpx;
  background: #f0f0f0;
  border-radius: 16rpx;
}

.lead-list {
  padding-bottom: 120rpx;
}

.lead-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.lead-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16rpx;
}

.lead-info {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.lead-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.lead-phone {
  font-size: 24rpx;
  color: #999999;
}

.lead-status {
  font-size: 22rpx;
  padding: 8rpx 16rpx;
  border-radius: 16rpx;
  background: #fff1f0;
  color: #f5222d;

  &.assigned {
    background: #e6f7ff;
    color: #1890ff;
  }

  &.contacted {
    background: #fff7e6;
    color: #faad14;
  }

  &.qualified {
    background: #f6ffed;
    color: #52c41a;
  }

  &.converted {
    background: #f6ffed;
    color: #52c41a;
  }

  &.rejected {
    background: #f5f5f5;
    color: #999999;
  }
}

.lead-body {
  padding: 16rpx 0;
  border-top: 1rpx solid #f5f5f5;
  border-bottom: 1rpx solid #f5f5f5;
}

.lead-meta {
  display: flex;
  gap: 24rpx;
  margin-bottom: 12rpx;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.meta-icon {
  font-size: 24rpx;
}

.meta-text {
  font-size: 26rpx;
  color: #666666;
}

.lead-budget {
  display: flex;
  align-items: baseline;
  gap: 8rpx;
}

.budget-label {
  font-size: 24rpx;
  color: #999999;
}

.budget-value {
  font-size: 32rpx;
  font-weight: 600;
  color: #1890ff;
}

.lead-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16rpx;
}

.assignee {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.assignee-label {
  font-size: 24rpx;
  color: #999999;
}

.assignee-name {
  font-size: 24rpx;
  color: #1890ff;
}

.lead-time {
  font-size: 22rpx;
  color: #cccccc;
}

.add-btn {
  position: fixed;
  right: 40rpx;
  bottom: 180rpx;
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #52c41a 0%, #389e0d 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(82, 196, 26, 0.4);
}

.add-icon {
  font-size: 56rpx;
  color: #ffffff;
  font-weight: 300;
}
</style>
