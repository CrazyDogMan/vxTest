const providerService = require('../../services/provider-service')

const categories = [
  { id: 'all', label: '全部' },
  { id: 'dog_walking', label: '遛狗' },
  { id: 'cat_feeding', label: '喂猫' },
  { id: 'boarding', label: '寄养' },
  { id: 'grooming', label: '洗护' }
]

const distanceOptions = [
  { value: 'all', label: '距离不限' },
  { value: '3', label: '3km 内' },
  { value: '5', label: '5km 内' }
]

Page({
  data: {
    categories,
    distanceOptions,
    category: 'all',
    sortBy: 'default',
    maxDistance: 'all',
    providers: []
  },

  onLoad(options) {
    this.setData({ category: options.category || 'all' })
    this.loadProviders()
  },

  onCategoryTap(event) {
    this.setData({ category: event.currentTarget.dataset.category })
    this.loadProviders()
  },

  onSortTap(event) {
    this.setData({ sortBy: event.currentTarget.dataset.sort })
    this.loadProviders()
  },

  onDistanceTap(event) {
    this.setData({ maxDistance: event.currentTarget.dataset.distance })
    this.loadProviders()
  },

  onProviderTap(event) {
    wx.navigateTo({ url: `/pages/provider-detail/index?id=${event.detail.providerId}` })
  },

  loadProviders() {
    const providers = providerService.getProviderList({
      category: this.data.category,
      sortBy: this.data.sortBy,
      maxDistance: this.data.maxDistance
    })
    this.setData({ providers })
  }
})
