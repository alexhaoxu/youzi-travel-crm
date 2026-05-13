<template>
  <view class="container">
    <view class="form-section">
      <view class="section-title">导游信息</view>
      
      <view class="form-item">
        <text class="form-label">导游姓名 <text class="required">*</text></text>
        <input type="text" placeholder="请输入导游姓名" v-model="form.name" />
      </view>

      <view class="form-item">
        <text class="form-label">联系电话 <text class="required">*</text></text>
        <input type="number" placeholder="请输入联系电话" v-model="form.phone" />
      </view>

      <view class="form-item">
        <text class="form-label">导游证号 <text class="required">*</text></text>
        <input type="text" placeholder="请输入导游证号" v-model="form.guideId" />
      </view>

      <view class="form-item">
        <text class="form-label">身份证号 <text class="required">*</text></text>
        <input type="text" placeholder="请输入身份证号" v-model="form.idCard" />
      </view>

      <view class="form-item">
        <text class="form-label">备注</text>
        <textarea placeholder="请输入备注信息" v-model="form.remark" :maxlength="500"></textarea>
      </view>
    </view>

    <view class="submit-btn" @click="handleSubmit">
      <text>{{ isEdit ? '保存修改' : '保存导游' }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api } from '@/api/mock'

const isEdit = ref(false)
const guideId = ref('')

const form = ref({
  name: '',
  phone: '',
  guideId: '',
  idCard: '',
  remark: '',
})

const handleSubmit = () => {
  if (!form.value.name.trim()) {
    uni.showToast({ title: '请输入导游姓名', icon: 'none' })
    return
  }
  if (!form.value.phone.trim()) {
    uni.showToast({ title: '请输入联系电话', icon: 'none' })
    return
  }
  if (!form.value.guideId.trim()) {
    uni.showToast({ title: '请输入导游证号', icon: 'none' })
    return
  }
  if (!form.value.idCard.trim()) {
    uni.showToast({ title: '请输入身份证号', icon: 'none' })
    return
  }

  const data = {
    id: isEdit.value ? guideId.value : 'G' + Date.now(),
    ...form.value,
  }

  if (isEdit.value) {
    api.guide.update(data).then(res => {
      if (res.code === 0) {
        uni.showToast({ title: '修改成功', icon: 'success' })
        setTimeout(() => { uni.navigateBack() }, 1500)
      }
    })
  } else {
    api.guide.create(data).then(res => {
      if (res.code === 0) {
        uni.showToast({ title: '添加成功', icon: 'success' })
        setTimeout(() => { uni.navigateBack() }, 1500)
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
    guideId.value = options.id
    api.guide.get(options.id).then(res => {
      if (res.code === 0 && res.data) {
        const data = res.data
        form.value = {
          name: data.name,
          phone: data.phone,
          guideId: data.guideId,
          idCard: data.idCard,
          remark: data.remark || '',
        }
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

.submit-btn {
  position: fixed;
  left: 20rpx;
  right: 20rpx;
  bottom: 40rpx;
  height: 96rpx;
  background: linear-gradient(135deg, #13c2c2 0%, #08979c 100%);
  border-radius: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(19, 194, 194, 0.4);

  text {
    font-size: 32rpx;
    font-weight: 600;
    color: #ffffff;
  }
}
</style>
