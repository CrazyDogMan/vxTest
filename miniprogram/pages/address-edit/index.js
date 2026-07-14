const userService = require('../../services/user-service')
const addressService = require('../../services/address-service')

Page({
  data: {
    addressId: '',
    form: {
      name: '',
      phone: '',
      fullAddress: '',
      isDefault: false
    }
  },

  onLoad(options) {
    if (!options.id) {
      return
    }

    const user = userService.getCurrentUser()
    const address = addressService.getAddressById(options.id, user._id)
    if (!address) {
      wx.showToast({ title: '地址不存在', icon: 'none' })
      return
    }

    this.setData({ addressId: address._id, form: { ...address } })
  },

  onInput(event) {
    const field = event.currentTarget.dataset.field
    this.setData({ [`form.${field}`]: event.detail.value })
  },

  onDefaultChange(event) {
    this.setData({ 'form.isDefault': event.detail.value })
  },

  onSave() {
    const user = userService.getCurrentUser()
    const result = addressService.saveAddress({
      userId: user._id,
      addressId: this.data.addressId,
      ...this.data.form
    })
    if (!result.success) {
      wx.showToast({ title: result.message, icon: 'none' })
      return
    }

    wx.showToast({ title: '地址已保存', icon: 'success' })
    wx.navigateBack()
  }
})
