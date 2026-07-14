const orderService = require('../../services/order-service')

const actionMap = {
  pending: [
    { status: 'accepted', label: '模拟服务者接单', primary: true },
    { status: 'cancelled', label: '取消预约' }
  ],
  accepted: [
    { status: 'in_service', label: '模拟开始服务', primary: true },
    { status: 'cancelled', label: '取消预约' }
  ],
  in_service: [
    { status: 'pending_review', label: '确认服务完成', primary: true }
  ],
  pending_review: [
    { status: 'review', label: '去评价', primary: true }
  ]
}

Page({
  data: {
    order: null,
    actions: []
  },

  onLoad(options) {
    this.orderId = options.id
  },

  onShow() {
    this.loadOrder()
  },

  onActionTap(event) {
    const nextStatus = event.currentTarget.dataset.status
    if (nextStatus === 'review') {
      wx.navigateTo({ url: `/pages/review/index?orderId=${this.orderId}` })
      return
    }

    const result = orderService.transitionOrderStatus(this.orderId, nextStatus)
    if (!result.success) {
      wx.showToast({ title: result.message, icon: 'none' })
      return
    }

    this.loadOrder()
    wx.showToast({ title: '订单状态已更新', icon: 'success' })
  },

  loadOrder() {
    const order = orderService.getOrderById(this.orderId)
    this.setData({
      order,
      actions: order ? actionMap[order.status] || [] : []
    })
  }
})
