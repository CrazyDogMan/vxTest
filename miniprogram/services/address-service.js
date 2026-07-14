const storageService = require('./storage-service')
const { isPhoneNumber } = require('../utils/validator')

let addressSequence = 3

function getAddressesByUserId(userId) {
  return storageService.getCollection('addresses')
    .filter((address) => address.userId === userId)
    .sort((a, b) => Number(b.isDefault) - Number(a.isDefault))
}

function getAddressById(addressId, userId) {
  return getAddressesByUserId(userId).find((address) => address._id === addressId) || null
}

function saveAddress({ userId, addressId, name, phone, fullAddress, isDefault }) {
  const normalizedName = name.trim()
  const normalizedPhone = phone.trim()
  const normalizedAddress = fullAddress.trim()
  if (!normalizedName || !isPhoneNumber(normalizedPhone) || !normalizedAddress) {
    return { success: false, message: '请填写联系人、有效手机号和完整地址' }
  }

  const addresses = storageService.getCollection('addresses')
  const index = addressId ? addresses.findIndex((address) => address._id === addressId && address.userId === userId) : -1
  if (addressId && index < 0) {
    return { success: false, message: '地址不存在或无权编辑' }
  }

  const hasOtherAddress = addresses.some((address) => address.userId === userId && address._id !== addressId)
  const shouldBeDefault = Boolean(isDefault) || !hasOtherAddress
  const addressData = {
    userId,
    name: normalizedName,
    phone: normalizedPhone,
    fullAddress: normalizedAddress,
    isDefault: shouldBeDefault
  }

  if (shouldBeDefault) {
    addresses.forEach((address) => {
      if (address.userId === userId) {
        address.isDefault = false
      }
    })
  }

  if (index >= 0) {
    addresses[index] = { ...addresses[index], ...addressData }
  } else {
    addresses.push({ _id: `address_${Date.now()}_${addressSequence++}`, ...addressData })
  }

  storageService.setCollection('addresses', addresses)
  return { success: true, address: index >= 0 ? addresses[index] : addresses[addresses.length - 1] }
}

function setDefaultAddress(addressId, userId) {
  const address = getAddressById(addressId, userId)
  if (!address) {
    return { success: false, message: '地址不存在或无权操作' }
  }

  return saveAddress({ ...address, userId, addressId, isDefault: true })
}

function deleteAddress(addressId, userId) {
  const addresses = storageService.getCollection('addresses')
  const index = addresses.findIndex((address) => address._id === addressId && address.userId === userId)
  if (index < 0) {
    return { success: false, message: '地址不存在或无权删除' }
  }

  const [deletedAddress] = addresses.splice(index, 1)
  if (deletedAddress.isDefault) {
    const replacement = addresses.find((address) => address.userId === userId)
    if (replacement) {
      replacement.isDefault = true
    }
  }

  storageService.setCollection('addresses', addresses)
  return { success: true }
}

module.exports = {
  getAddressesByUserId,
  getAddressById,
  saveAddress,
  setDefaultAddress,
  deleteAddress
}
