const { pets } = require('../mock/users')
const { addresses } = require('../mock/users')
const { orders } = require('../mock/orders')
const { reviews } = require('../mock/reviews')

const STORAGE_VERSION = 1
const STORAGE_VERSION_KEY = 'wangyouyue_storage_version'
const STORAGE_KEYS = {
  pets: 'wangyouyue_pets',
  addresses: 'wangyouyue_addresses',
  orders: 'wangyouyue_orders',
  reviews: 'wangyouyue_reviews'
}

function initializeStorage() {
  const storedVersion = safeGet(STORAGE_VERSION_KEY)

  Object.keys(STORAGE_KEYS).forEach((collectionName) => {
    const storedValue = safeGet(STORAGE_KEYS[collectionName])
    if (!Array.isArray(storedValue)) {
      safeSet(STORAGE_KEYS[collectionName], createSeedData(collectionName))
    }
  })

  if (storedVersion !== STORAGE_VERSION) {
    safeSet(STORAGE_VERSION_KEY, STORAGE_VERSION)
  }
}

function getCollection(collectionName) {
  const key = getCollectionKey(collectionName)
  const value = safeGet(key)

  if (Array.isArray(value)) {
    return clone(value)
  }

  const fallback = createSeedData(collectionName)
  logWarning(`本地 ${collectionName} 数据无效，已回退为种子数据`)
  safeSet(key, fallback)
  return clone(fallback)
}

function setCollection(collectionName, items) {
  if (!Array.isArray(items)) {
    throw new Error('本地集合必须保存为数组')
  }

  return safeSet(getCollectionKey(collectionName), clone(items))
}

function getCollectionKey(collectionName) {
  const key = STORAGE_KEYS[collectionName]
  if (!key) {
    throw new Error(`未知本地集合：${collectionName}`)
  }
  return key
}

function createSeedData(collectionName) {
  const seedSources = { pets, addresses, orders, reviews }
  const source = seedSources[collectionName]
  if (!source) {
    throw new Error(`未知种子集合：${collectionName}`)
  }
  return clone(source)
}

function safeGet(key) {
  try {
    return wx.getStorageSync(key)
  } catch (error) {
    logWarning(`读取本地存储失败：${key}`)
    return undefined
  }
}

function safeSet(key, value) {
  try {
    wx.setStorageSync(key, value)
    return true
  } catch (error) {
    logWarning(`写入本地存储失败：${key}`)
    return false
  }
}

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

function logWarning(message) {
  console.warn(`[汪友约存储] ${message}`)
}

module.exports = {
  STORAGE_VERSION,
  STORAGE_VERSION_KEY,
  STORAGE_KEYS,
  initializeStorage,
  getCollection,
  setCollection
}
