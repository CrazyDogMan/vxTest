const userService = require('../../services/user-service')
const orderService = require('../../services/order-service')
const reviewService = require('../../services/review-service')

const reviewTags = ['准时', '有耐心', '照顾细心', '回复及时', '宠物很喜欢']

Page({
  data: {
    order: null,
    stars: [1, 2, 3, 4, 5],
    reviewTags: reviewTags.map((label) => ({ label, selected: false })),
    rating: 0,
    selectedTags: [],
    content: '',
    images: [],
    submitted: false
  },

  onLoad(options) {
    const order = orderService.getOrderById(options.orderId)
    this.setData({ order })
  },

  onStarTap(event) {
    this.setData({ rating: Number(event.currentTarget.dataset.rating) })
  },

  onTagTap(event) {
    const tag = event.currentTarget.dataset.tag
    const reviewTags = this.data.reviewTags.map((item) => ({
      ...item,
      selected: item.label === tag ? !item.selected : item.selected
    }))
    const selectedTags = reviewTags.filter((item) => item.selected).map((item) => item.label)

    this.setData({ reviewTags, selectedTags })
  },

  onContentInput(event) {
    this.setData({ content: event.detail.value })
  },

  onChooseImages() {
    const remaining = 3 - this.data.images.length
    if (remaining <= 0) {
      wx.showToast({ title: '最多选择 3 张图片', icon: 'none' })
      return
    }

    wx.chooseMedia({
      count: remaining,
      mediaType: ['image'],
      success: (result) => {
        const paths = result.tempFiles.map((file) => file.tempFilePath)
        this.setData({ images: [...this.data.images, ...paths] })
      }
    })
  },

  onRemoveImage(event) {
    const index = Number(event.currentTarget.dataset.index)
    this.setData({ images: this.data.images.filter((_, itemIndex) => itemIndex !== index) })
  },

  onSubmit() {
    const { order, rating, content, selectedTags, images } = this.data
    if (!order || order.status !== 'pending_review') {
      wx.showToast({ title: '当前订单不可评价', icon: 'none' })
      return
    }

    const user = userService.getCurrentUser()
    const result = reviewService.createReview({
      order,
      userId: user._id,
      rating,
      content,
      tags: selectedTags,
      images
    })

    if (!result.success) {
      wx.showToast({ title: result.message, icon: 'none' })
      return
    }

    orderService.transitionOrderStatus(order._id, 'completed')
    this.setData({ submitted: true })
    wx.showToast({ title: '评价已提交', icon: 'success' })
  },

  onReturnToOrder() {
    wx.navigateBack()
  }
})
