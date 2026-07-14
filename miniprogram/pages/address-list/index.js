const userService = require('../../services/user-service')
const addressService = require('../../services/address-service')

Page({
  data: {
    addresses: []
  },

  onShow() {
    const user = userService.getCurrentUser()
    this.setData({ addresses: addressService.getAddressesByUserId(user._id) })
  },

  onAddAddress() {
    wx.navigateTo({ url: '/pages/address-edit/index' })
  },

  onEditAddress(event) {
    wx.navigateTo({ url: `/pages/address-edit/index?id=${event.currentTarget.dataset.addressId}` })
  },

  onSetDefault(event) {
    const user = userService.getCurrentUser()
    const result = addressService.setDefaultAddress(event.currentTarget.dataset.addressId, user._id)
    if (!result.success) {
      wx.showToast({ title: result.message, icon: 'none' })
      return
    }
    this.onShow()
  },

  onDeleteAddress(event) {
    const addressId = event.currentTarget.dataset.addressId
    wx.showModal({
      title: '删除地址',
      content: '删除后不可恢复，是否继续？',
      success: (modalResult) => {
        if (!modalResult.confirm) {
          return
        }
        const user = userService.getCurrentUser()
        const result = addressService.deleteAddress(addressId, user._id)
        if (!result.success) {
          wx.showToast({ title: result.message, icon: 'none' })
          return
        }
        this.onShow()
      }
    })
  }
})
