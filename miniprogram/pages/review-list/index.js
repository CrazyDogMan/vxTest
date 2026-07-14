const userService = require('../../services/user-service')
const reviewService = require('../../services/review-service')

Page({
  data: {
    reviews: []
  },

  onShow() {
    const user = userService.getCurrentUser()
    this.setData({ reviews: reviewService.getReviewsByUserId(user._id) })
  }
})
