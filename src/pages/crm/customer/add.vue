<template>
  <view class="container">
    <view class="form-section">
      <view class="section-title">基本信息</view>
      
      <view class="form-item">
        <text class="form-label">客户名称 <text class="required">*</text></text>
        <input type="text" placeholder="请输入客户名称" v-model="form.name" />
      </view>

      <view class="form-item">
        <text class="form-label">联系人 <text class="required">*</text></text>
        <input type="text" placeholder="请输入联系人姓名" v-model="form.contact" />
      </view>

      <view class="form-item">
        <text class="form-label">联系电话 <text class="required">*</text></text>
        <input type="number" placeholder="请输入联系电话" v-model="form.phone" />
      </view>

      <view class="form-item" v-if="isTeam">
        <text class="form-label">公司名称</text>
        <input type="text" placeholder="请输入公司名称" v-model="form.company" />
      </view>

      <view class="form-item" v-if="isTeam">
        <text class="form-label">开票信息</text>
        <textarea placeholder="请输入开票信息" v-model="form.invoiceInfo" :maxlength="500"></textarea>
      </view>

      <view class="form-item">
        <text class="form-label">地址</text>
        <textarea placeholder="请输入地址" v-model="form.address" :maxlength="500"></textarea>
      </view>

      <view class="form-item">
        <text class="form-label">客户来源</text>
        <picker :value="sourceIndex" :range="sourceOptions" range-key="label" @change="handleSourceChange">
          <view class="picker-content">
            <text>{{ sourceOptions[sourceIndex].label }}</text>
            <text class="picker-arrow">›</text>
          </view>
        </picker>
      </view>

      <view class="form-item">
        <text class="form-label">客户状态</text>
        <picker :value="statusIndex" :range="statusOptions" range-key="label" @change="handleStatusChange">
          <view class="picker-content">
            <text>{{ statusOptions[statusIndex].label }}</text>
            <text class="picker-arrow">›</text>
          </view>
        </picker>
      </view>

      <view class="form-item">
        <text class="form-label">备注</text>
        <textarea placeholder="请输入备注信息" v-model="form.remark" :maxlength="500"></textarea>
      </view>
    </view>

    <view class="submit-btn" @click="handleSubmit">
      <text>{{ isEdit ? '保存修改' : '保存客户' }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { api } from '@/api/mock'
import type { Customer } from '@/types'

const isEdit = ref(false)
const customerId = ref('')

const form = ref({
  name: '',
  contact: '',
  phone: '',
  company: '',
  invoiceInfo: '',
  address: '',
  source: 'website',
  status: 'potential',
  remark: '',
})

const sourceOptions = [
  { label: '官网', value: 'website' },
  { label: '转介绍', value: 'referral' },
  { label: '展会', value: 'exhibition' },
  { label: '地推', value: 'ground' },
  { label: '线上广告', value: 'online' },
]

const statusOptions = [
  { label: '潜在', value: 'potential' },
  { label: '已联系', value: 'contacted' },
  { label: '洽谈中', value: 'negotiating' },
  { label: '已签约', value: 'closed' },
  { label: '流失', value: 'lost' },
]

const sourceIndex = ref(0)
const statusIndex = ref(0)

const isTeam = computed(() => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as any
  return currentPage?.options?.type !== 'individual'
})

const handleSourceChange = (e: any) => {
  sourceIndex.value = e.detail.value
  form.value.source = sourceOptions[e.detail.value].value
}

const handleStatusChange = (e: any) => {
  statusIndex.value = e.detail.value
  form.value.status = statusOptions[e.detail.value].value
}

const handleSubmit = () => {
  if (!form.value.name.trim()) {
    uni.showToast({ title: '请输入客户名称', icon: 'none' })
    return
  }
  if (!form.value.contact.trim()) {
    uni.showToast({ title: '请输入联系人', icon: 'none' })
    return
  }
  if (!form.value.phone.trim()) {
    uni.showToast({ title: '请输入联系电话', icon: 'none' })
    return
  }

  const customer: Customer = {
    id: isEdit.value ? customerId.value : 'C' + Date.now(),
    name: form.value.name,
    contact: form.value.contact,
    phone: form.value.phone,
    company: form.value.company,
    invoiceInfo: form.value.invoiceInfo,
    address: form.value.address,
    source: form.value.source,
    status: form.value.status,
    remark: form.value.remark,
    type: isTeam.value ? 'team' : 'individual',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  if (isEdit.value) {
    api.customers.update(customer).then(res => {
      if (res.code === 0) {
        uni.showToast({ title: '修改成功', icon: 'success' })
        setTimeout(() => {
          uni.navigateBack()
        }, 1500)
      }
    })
  } else {
    api.customers.create(customer).then(res => {
      if (res.code === 0) {
        uni.showToast({ title: '添加成功', icon: 'success' })
        setTimeout(() => {
          uni.navigateBack()
        }, 1500)
      }
    })
  }
}

onMounted(() => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as any
  const options = currentPage?.options || {}
  
  if (options.id) {
    isEdit.value = true
    customerId.value = options.id
    api.customers.get(options.id).then(res => {
      if (res.code === 0 && res.data) {
        const data = res.data
        form.value = {
          name: data.name,
          contact: data.contact,
          phone: data.phone,
          company: data.company || '',
          invoiceInfo: data.invoiceInfo || '',
          address: data.address || '',
          source: data.source,
          status: data.status,
          remark: data.remark || '',
        }
        sourceIndex.value = sourceOptions.findIndex(s => s.value === data.source)
        statusIndex.value = statusOptions.findIndex(s => s.value === data.status)
      }
    })
  }
})
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20rpx;
  padding-bottom: 160rpx;
}

.form-section {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #1f1f1f;
  margin-bottom: 24rpx;
}

.form-item {
  margin-bottom: 24rpx;

  &:last-child {
    margin-bottom: 0;
  }
}

.form-label {
  display: block;
  font-size: 28rpx;
  color: #666666;
  margin-bottom: 12rpx;

  .required {
    color: #f5222d;
  }
}

.form-item input {
  width: 100%;
  height: 88rpx;
  background: #f5f5f5;
  border-radius: 12rpx;
  padding: 0 24rpx;
  font-size: 28rpx;
  box-sizing: border-box;
}

.form-item textarea {
  width: 100%;
  height: 160rpx;
  background: #f5f5f5;
  border-radius: 12rpx;
  padding: 20rpx 24rpx;
  font-size: 28rpx;
  box-sizing: border-box;
}

.picker-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 88rpx;
  background: #f5f5f5;
  border-radius: 12rpx;
  padding: 0 24rpx;
  font-size: 28rpx;
  color: #333333;
}

.picker-arrow {
  font-size: 36rpx;
  color: #999999;
}

.submit-btn {
  position: fixed;
  left: 20rpx;
  right: 20rpx;
  bottom: 40rpx;
  height: 96rpx;
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  border-radius: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(24, 144, 255, 0.4);

  text {
    font-size: 32rpx;
    font-weight: 600;
    color: #ffffff;
  }
}
</style>
