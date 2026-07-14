const userService = require('../../services/user-service')
const orderService = require('../../services/order-service')

Page({
  data: {
    orders: []
  },

  onShow() {
    const user = userService.getCurrentUser()
    this.setData({ orders: orderService.getOrdersByUserId(user._id) })
  },

  onOrderTap(event) {
    wx.navigateTo({ url: `/pages/order-detail/index?id=${event.detail.orderId}` })
  }
})
