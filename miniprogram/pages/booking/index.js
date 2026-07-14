const providerService = require('../../services/provider-service')
const userService = require('../../services/user-service')
const orderService = require('../../services/order-service')
const addressService = require('../../services/address-service')
const { isPhoneNumber } = require('../../utils/validator')

Page({
  data: {
    provider: null,
    pets: [],
    addresses: [],
    selectedServiceId: '',
    selectedSlotId: '',
    selectedPetId: '',
    selectedAddressId: '',
    contact: '',
    remark: '',
    createdOrder: null,
    submitting: false
  },

  onLoad(options) {
    const provider = providerService.getProviderById(options.providerId)
    const user = userService.getCurrentUser()
    const pets = userService.getPetsByUserId(user._id)
    const addresses = addressService.getAddressesByUserId(user._id)
    const defaultAddress = addresses.find((address) => address.isDefault) || addresses[0]

    this.setData({
      provider,
      pets,
      addresses,
      selectedServiceId: options.serviceId || (provider && provider.services[0] ? provider.services[0]._id : ''),
      selectedSlotId: options.slotId || (provider && provider.availableSlots[0] ? provider.availableSlots[0]._id : ''),
      selectedPetId: pets[0] ? pets[0]._id : '',
      selectedAddressId: defaultAddress ? defaultAddress._id : '',
      contact: user.phone
    })
  },

  onServiceTap(event) {
    this.setData({ selectedServiceId: event.currentTarget.dataset.serviceId })
  },

  onSlotTap(event) {
    this.setData({ selectedSlotId: event.currentTarget.dataset.slotId })
  },

  onPetTap(event) {
    this.setData({ selectedPetId: event.currentTarget.dataset.petId })
  },

  onAddressTap(event) {
    this.setData({ selectedAddressId: event.currentTarget.dataset.addressId })
  },

  onContactInput(event) {
    this.setData({ contact: event.detail.value })
  },

  onRemarkInput(event) {
    this.setData({ remark: event.detail.value })
  },

  onSubmit() {
    if (this.data.submitting || this.data.createdOrder) {
      return
    }

    const { provider, selectedServiceId, selectedSlotId, selectedPetId, selectedAddressId, contact, remark } = this.data
    const user = userService.getCurrentUser()
    const service = provider && provider.services.find((item) => item._id === selectedServiceId)
    const slot = provider && provider.availableSlots.find((item) => item._id === selectedSlotId)
    const pet = this.data.pets.find((item) => item._id === selectedPetId)
    const address = this.data.addresses.find((item) => item._id === selectedAddressId)

    if (!provider || !service || !slot || !pet || !address) {
      wx.showToast({ title: '请完成预约信息', icon: 'none' })
      return
    }

    if (!isPhoneNumber(contact)) {
      wx.showToast({ title: '请输入有效手机号', icon: 'none' })
      return
    }

    this.setData({ submitting: true })
    try {
      const createdOrder = orderService.createOrder({
        userId: user._id,
        provider,
        service,
        pet,
        slot,
        address,
        remark,
        contact
      })

      this.setData({ createdOrder })
      wx.showToast({ title: '预约已提交', icon: 'success' })
    } finally {
      this.setData({ submitting: false })
    }
  },

  onBackToDetail() {
    wx.navigateBack()
  },

  onViewOrders() {
    wx.navigateTo({ url: '/pages/order-list/index' })
  }
})
