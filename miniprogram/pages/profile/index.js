const userService = require('../../services/user-service')

const menuItems = [
  { label: '我的宠物', action: 'pets', hint: '管理宠物资料' },
  { label: '我的订单', action: 'orders', hint: '查看预约进度' },
  { label: '我的评价', action: 'reviews', hint: '已提交评价' },
  { label: '收货地址', action: 'addresses', hint: '预约服务地址' },
  { label: '服务者入驻', action: 'provider', hint: '成为宠物服务者' },
  { label: '设置', action: 'settings', hint: '账号与隐私' }
]

Page({
  data: {
    user: null,
    menuItems
  },

  onShow() {
    const user = userService.getCurrentUser()
    this.setData({ user: { ...user, avatarText: user.nickname.charAt(0) } })
  },

  onMenuTap(event) {
    const { action } = event.currentTarget.dataset
    const pageMap = {
      pets: '/pages/pet-list/index',
      orders: '/pages/order-list/index',
      reviews: '/pages/review-list/index',
      addresses: '/pages/address-list/index'
    }

    if (pageMap[action]) {
      wx.navigateTo({ url: pageMap[action] })
      return
    }

    wx.showToast({ title: '该入口将在后续迭代开放', icon: 'none' })
  }
})
