const providerService = require('../../services/provider-service')

const categories = [
  { id: 'dog_walking', label: '遛狗', icon: '🐕' },
  { id: 'cat_feeding', label: '喂猫', icon: '🐈' },
  { id: 'boarding', label: '寄养', icon: '🏠' },
  { id: 'grooming', label: '洗护', icon: '🫧' }
]

Page({
  data: {
    categories,
    activeCategory: 'all',
    keyword: '',
    providers: []
  },

  onLoad() {
    this.loadProviders()
  },

  onSearchInput(event) {
    this.setData({ keyword: event.detail.value })
    this.loadProviders()
  },

  onCategoryTap(event) {
    const { category } = event.currentTarget.dataset
    wx.navigateTo({ url: `/pages/provider-list/index?category=${category}` })
  },

  onViewAllTap() {
    wx.navigateTo({ url: '/pages/provider-list/index' })
  },

  onProviderTap(event) {
    const { providerId } = event.detail
    wx.navigateTo({ url: `/pages/provider-detail/index?id=${providerId}` })
  },

  loadProviders() {
    const providers = providerService.getRecommendedProviders({
      category: this.data.activeCategory,
      keyword: this.data.keyword
    })
    this.setData({ providers })
  }
})
