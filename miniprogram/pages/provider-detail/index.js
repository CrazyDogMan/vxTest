const providerService = require('../../services/provider-service')

Page({
  data: {
    provider: null,
    selectedServiceId: '',
    selectedSlotId: ''
  },

  onLoad(options) {
    const provider = providerService.getProviderById(options.id)
    this.setData({
      provider,
      selectedServiceId: provider && provider.services[0] ? provider.services[0]._id : '',
      selectedSlotId: provider && provider.availableSlots[0] ? provider.availableSlots[0]._id : ''
    })
  },

  onServiceTap(event) {
    this.setData({ selectedServiceId: event.currentTarget.dataset.serviceId })
  },

  onSlotTap(event) {
    this.setData({ selectedSlotId: event.currentTarget.dataset.slotId })
  },

  onBookingTap() {
    if (!this.data.selectedServiceId || !this.data.selectedSlotId) {
      wx.showToast({ title: '请选择服务项目和时间', icon: 'none' })
      return
    }

    const { provider, selectedServiceId, selectedSlotId } = this.data
    wx.navigateTo({
      url: `/pages/booking/index?providerId=${provider._id}&serviceId=${selectedServiceId}&slotId=${selectedSlotId}`
    })
  }
})
