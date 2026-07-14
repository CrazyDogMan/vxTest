const userService = require('../../services/user-service')

const petTypes = [
  { label: '狗狗', value: 'dog' },
  { label: '猫咪', value: 'cat' },
  { label: '其他宠物', value: 'other' }
]

Page({
  data: {
    petTypes,
    typeIndex: 0,
    genders: [
      { label: '公', value: 'male' },
      { label: '母', value: 'female' },
      { label: '未知', value: 'unknown' }
    ],
    petId: '',
    form: {
      name: '',
      type: 'dog',
      breed: '',
      gender: 'unknown',
      ageMonths: '',
      weight: '',
      remark: ''
    }
  },

  onLoad(options) {
    if (!options.id) {
      return
    }

    const user = userService.getCurrentUser()
    const pet = userService.getPetById(options.id, user._id)
    if (!pet) {
      wx.showToast({ title: '宠物不存在', icon: 'none' })
      return
    }

    this.setData({
      petId: pet._id,
      form: { ...pet },
      typeIndex: Math.max(0, petTypes.findIndex((item) => item.value === pet.type))
    })
  },

  onInput(event) {
    const field = event.currentTarget.dataset.field
    this.setData({ [`form.${field}`]: event.detail.value })
  },

  onTypeChange(event) {
    const typeIndex = Number(event.detail.value)
    this.setData({
      typeIndex,
      'form.type': petTypes[typeIndex].value
    })
  },

  onGenderTap(event) {
    this.setData({ 'form.gender': event.currentTarget.dataset.gender })
  },

  onSave() {
    const user = userService.getCurrentUser()
    const result = userService.savePet({
      userId: user._id,
      petId: this.data.petId,
      ...this.data.form
    })

    if (!result.success) {
      wx.showToast({ title: result.message, icon: 'none' })
      return
    }

    wx.showToast({ title: '宠物资料已保存', icon: 'success' })
    wx.navigateBack()
  }
})
