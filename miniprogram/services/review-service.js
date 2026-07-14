const storageService = require('./storage-service')

function createReview({ order, userId, rating, content, tags, images }) {
  const normalizedContent = content.trim()
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { success: false, message: '请选择 1～5 星评分' }
  }

  if (!normalizedContent) {
    return { success: false, message: '请填写评价内容' }
  }

  if (images.length > 3) {
    return { success: false, message: '最多上传 3 张图片' }
  }

  const reviews = storageService.getCollection('reviews')
  if (reviews.some((review) => review.orderId === order._id)) {
    return { success: false, message: '该订单已评价' }
  }

  const review = {
    _id: `review_${Date.now()}`,
    orderId: order._id,
    userId,
    providerId: order.providerId,
    providerName: order.providerName,
    serviceName: order.serviceName,
    appointmentTime: order.appointmentTime,
    rating,
    content: normalizedContent,
    tags,
    images,
    createdAt: new Date().toISOString()
  }

  reviews.unshift(review)
  storageService.setCollection('reviews', reviews)
  return { success: true, review }
}

function getReviewsByUserId(userId) {
  return storageService.getCollection('reviews')
    .filter((review) => review.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

function getReviewsByProviderId(providerId) {
  return storageService.getCollection('reviews')
    .filter((review) => review.providerId === providerId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

module.exports = {
  createReview,
  getReviewsByUserId,
  getReviewsByProviderId
}
