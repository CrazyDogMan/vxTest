const storageService = require('./services/storage-service')

App({
  onLaunch() {
    storageService.initializeStorage()
  },

  globalData: {
    appName: '汪友约'
  }
})
