<template>
  <view class="container">
    <view class="form-card">
      <view class="form-title">记账类型</view>
      <view class="type-selector">
        <view 
          class="type-item" 
          :class="{ active: form.type === 'income' }"
          @click="form.type = 'income'"
        >
          <text class="type-icon">📥</text>
          <text class="type-label">收入</text>
        </view>
        <view 
          class="type-item" 
          :class="{ active: form.type === 'expense' }"
          @click="form.type = 'expense'"
        >
          <text class="type-icon">📤</text>
          <text class="type-label">支出</text>
        </view>
      </view>
    </view>

    <view class="form-card">
      <view class="form-title">金额</view>
      <view class="amount-input-wrap">
        <text class="amount-symbol">¥</text>
        <input 
          class="amount-input" 
          type="digit" 
          placeholder="0.00" 
          v-model="form.amount"
        />
      </view>
    </view>

    <view class="form-card">
      <view class="form-title">{{ form.type === 'income' ? '收入分类' : '支出分类' }}</view>
      <view class="category-grid">
        <view 
          class="category-item" 
          v-for="cat in categories" 
          :key="cat"
          :class="{ active: form.category === cat }"
          @click="form.category = cat"
        >
          <text>{{ cat }}</text>
        </view>
      </view>
    </view>

    <view class="form-card">
      <view class="form-title">备注说明</view>
      <textarea 
        class="form-textarea" 
        placeholder="请输入备注说明（可选）" 
        v-model="form.description"
        :maxlength="200"
      />
      <text class="textarea-count">{{ form.description.length }}/200</text>
    </view>

    <view class="form-card">
      <view class="form-title">凭证上传</view>
      <view class="upload-area" @click="handleUpload">
        <text class="upload-icon">📷</text>
        <text class="upload-text">点击上传凭证照片</text>
      </view>
    </view>

    <view class="submit-btn" @click="handleSubmit">
      <text>确认记账</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { api } from '@/api/mock'

const form = ref({
  type: 'income' as 'income' | 'expense',
  amount: '',
  category: '',
  description: '',
})

const incomeCategories = [
  '销售收入', '服务收入', '咨询费', '佣金收入', '其他收入'
]

const expenseCategories = [
  '办公费', '差旅费', '房租', '水电费', '工资', '社保', '原材料采购', '广告费', '其他支出'
]

const categories = computed(() => {
  return form.value.type === 'income' ? incomeCategories : expenseCategories
})

const handleUpload = () => {
  uni.showToast({ title: '上传功能开发中', icon: 'none' })
}

const handleSubmit = () => {
  if (!form.value.amount) {
    uni.showToast({ title: '请输入金额', icon: 'none' })
    return
  }
  if (!form.value.category) {
    uni.showToast({ title: '请选择分类', icon: 'none' })
    return
  }

  api.accounting.create({
    type: form.value.type,
    category: form.value.category,
    amount: parseFloat(form.value.amount),
    description: form.value.description,
    date: new Date().toISOString().split('T')[0],
  }).then(() => {
    uni.showToast({ title: '记账成功', icon: 'success' })
    setTimeout(() => uni.navigateBack(), 1500)
  })
}
</script>

<style lang="scss" scoped>
.form-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.form-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #1f1f1f;
  margin-bottom: 20rpx;
}

.type-selector {
  display: flex;
  gap: 20rpx;
}

.type-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
  padding: 32rpx;
  background: #f8f9fa;
  border-radius: 16rpx;
  border: 2rpx solid transparent;
  
  &.active {
    background: #e6f7ff;
    border-color: #1890ff;
  }
}

.type-icon {
  font-size: 48rpx;
}

.type-label {
  font-size: 28rpx;
  color: #666666;
}

.amount-input-wrap {
  display: flex;
  align-items: center;
  padding: 0 24rpx;
  background: #f8f9fa;
  border-radius: 12rpx;
}

.amount-symbol {
  font-size: 40rpx;
  color: #1890ff;
  font-weight: 600;
}

.amount-input {
  flex: 1;
  height: 100rpx;
  font-size: 48rpx;
  font-weight: 600;
  color: #1f1f1f;
}

.category-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.category-item {
  padding: 16rpx 28rpx;
  background: #f8f9fa;
  border-radius: 24rpx;
  font-size: 26rpx;
  color: #666666;
  
  &.active {
    background: #1890ff;
    color: #ffffff;
  }
}

.form-textarea {
  width: 100%;
  height: 160rpx;
  padding: 20rpx 24rpx;
  background: #f8f9fa;
  border-radius: 12rpx;
  font-size: 28rpx;
  box-sizing: border-box;
}

.textarea-count {
  display: block;
  text-align: right;
  font-size: 22rpx;
  color: #999999;
  margin-top: 12rpx;
}

.upload-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200rpx;
  background: #f8f9fa;
  border-radius: 12rpx;
  border: 2rpx dashed #d9d9d9;
}

.upload-icon {
  font-size: 48rpx;
  margin-bottom: 12rpx;
}

.upload-text {
  font-size: 26rpx;
  color: #999999;
}

.submit-btn {
  width: 100%;
  height: 96rpx;
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  border-radius: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 40rpx;
  margin-bottom: calc(40rpx + env(safe-area-inset-bottom));
  
  text {
    font-size: 32rpx;
    font-weight: 500;
    color: #ffffff;
  }
}
</style>
