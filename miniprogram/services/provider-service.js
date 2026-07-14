const { providers } = require('../mock/providers')
const reviewService = require('./review-service')

function getProviderList({ category = 'all', keyword = '', sortBy = 'default', maxDistance = 'all' } = {}) {
  const normalizedKeyword = keyword.trim().toLowerCase()
  const distanceLimit = Number(maxDistance)
  const hasDistanceLimit = Number.isFinite(distanceLimit) && distanceLimit > 0

  const result = providers.filter((provider) => {
    const matchesCategory = category === 'all' || provider.services.some((service) => service.category === category)
    const searchableText = [
      provider.name,
      provider.description,
      ...provider.tags,
      ...provider.services.map((service) => service.name)
    ].join(' ').toLowerCase()

    const matchesKeyword = !normalizedKeyword || searchableText.includes(normalizedKeyword)
    const matchesDistance = !hasDistanceLimit || provider.distance <= distanceLimit

    return matchesCategory && matchesKeyword && matchesDistance
  })

  if (sortBy === 'price') {
    return result.sort((a, b) => getStartingPrice(a) - getStartingPrice(b))
  }

  if (sortBy === 'rating') {
    return result.sort((a, b) => b.rating - a.rating || b.orderCount - a.orderCount)
  }

  return result
}

function getStartingPrice(provider) {
  return Math.min(...provider.services.map((service) => service.price))
}

function getRecommendedProviders(options) {
  return getProviderList(options)
}

function getProviderById(providerId) {
  const provider = providers.find((item) => item._id === providerId)
  if (!provider) {
    return null
  }

  return {
    ...provider,
    reviews: [...reviewService.getReviewsByProviderId(providerId), ...provider.reviews]
  }
}

module.exports = {
  getProviderList,
  getRecommendedProviders,
  getProviderById
}
