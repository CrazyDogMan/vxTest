const userService = require('../../services/user-service')

const typeLabels = { dog: '狗狗', cat: '猫咪', other: '其他宠物' }
const typeIcons = { dog: '🐕', cat: '🐈', other: '🐾' }

Page({
  data: {
    pets: []
  },

  onShow() {
    const user = userService.getCurrentUser()
    const pets = userService.getPetsByUserId(user._id).map((pet) => ({
      ...pet,
      typeLabel: typeLabels[pet.type] || '其他宠物',
      typeIcon: typeIcons[pet.type] || '🐾'
    }))
    this.setData({ pets })
  },

  onAddPet() {
    wx.navigateTo({ url: '/pages/pet-edit/index' })
  },

  onEditPet(event) {
    wx.navigateTo({ url: `/pages/pet-edit/index?id=${event.currentTarget.dataset.petId}` })
  }
})
