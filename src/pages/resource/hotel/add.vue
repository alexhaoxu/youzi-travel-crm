<template>
  <view class="container">
    <view class="form-section">
      <view class="section-title">酒店信息</view>
      
      <view class="form-item">
        <text class="form-label">酒店名称 <text class="required">*</text></text>
        <input type="text" placeholder="请输入酒店名称" v-model="form.name" />
      </view>

      <view class="form-item">
        <text class="form-label">销售经理 <text class="required">*</text></text>
        <input type="text" placeholder="请输入销售经理姓名" v-model="form.manager" />
      </view>

      <view class="form-item">
        <text class="form-label">联系电话 <text class="required">*</text></text>
        <input type="number" placeholder="请输入联系电话" v-model="form.phone" />
      </view>

      <view class="form-item">
        <text class="form-label">酒店星级</text>
        <picker :value="starIndex" :range="starOptions" range-key="label" @change="handleStarChange">
          <view class="picker-content">
            <text>{{ starOptions[starIndex].label }}</text>
            <text class="picker-arrow">›</text>
          </view>
        </picker>
      </view>

      <view class="form-item">
        <text class="form-label">地址</text>
        <textarea placeholder="请输入酒店地址" v-model="form.address" :maxlength="500"></textarea>
      </view>

      <view class="form-item">
        <text class="form-label">备注</text>
        <textarea placeholder="请输入备注信息" v-model="form.remark" :maxlength="500"></textarea>
      </view>
    </view>

    <view class="submit-btn" @click="handleSubmit">
      <text>{{ isEdit ? '保存修改' : '保存酒店' }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api } from '@/api/mock'

const isEdit = ref(false)
const hotelId = ref('')
const starIndex = ref(0)

const starOptions = [
  { label: '未设置', value: 0 },
  { label: '1星', value: 1 },
  { label: '2星', value: 2 },
  { label: '3星', value: 3 },
  { label: '4星', value: 4 },
  { label: '5星', value: 5 },
]

const form = ref({
  name: '',
  manager: '',
  phone: '',
  star: 0,
  address: '',
  remark: '',
})

const handleStarChange = (e: any) => {
  starIndex.value = e.detail.value
  form.value.star = starOptions[e.detail.value].value
}

const handleSubmit = () => {
  if (!form.value.name.trim()) {
    uni.showToast({ title: '请输入酒店名称', icon: 'none' })
    return
  }
  if (!form.value.manager.trim()) {
    uni.showToast({ title: '请输入销售经理', icon: 'none' })
    return
  }
  if (!form.value.phone.trim()) {
    uni.showToast({ title: '请输入联系电话', icon: 'none' })
    return
  }

  const data = {
    id: isEdit.value ? hotelId.value : 'H' + Date.now(),
    ...form.value,
  }

  if (isEdit.value) {
    api.hotel.update(data).then(res => {
      if (res.code === 0) {
        uni.showToast({ title: '修改成功', icon: 'success' })
        setTimeout(() => { uni.navigateBack() }, 1500)
      }
    })
  } else {
    api.hotel.create(data).then(res => {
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
    hotelId.value = options.id
    api.hotel.get(options.id).then(res => {
      if (res.code === 0 && res.data) {
        const data = res.data
        form.value = {
          name: data.name,
          manager: data.manager,
          phone: data.phone,
          star: data.star || 0,
          address: data.address || '',
          remark: data.remark || '',
        }
        starIndex.value = starOptions.findIndex(s => s.value === data.star)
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
  background: linear-gradient(135deg, #faad14 0%, #d48806 100%);
  border-radius: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(250, 173, 20, 0.4);

  text {
    font-size: 32rpx;
    font-weight: 600;
    color: #ffffff;
  }
}
</style>
