const { currentUser } = require('../mock/users')
const storageService = require('./storage-service')

let petSequence = 3

function getCurrentUser() {
  return currentUser
}

function getPetsByUserId(userId) {
  return storageService.getCollection('pets').filter((pet) => pet.userId === userId)
}

function getAddressesByUserId(userId) {
  return storageService.getCollection('addresses').filter((address) => address.userId === userId)
}

function getPetById(petId, userId) {
  return getPetsByUserId(userId).find((pet) => pet._id === petId) || null
}

function savePet({ userId, petId, name, type, breed, gender, ageMonths, weight, remark }) {
  const normalizedName = name.trim()
  if (!normalizedName || !['dog', 'cat', 'other'].includes(type)) {
    return { success: false, message: '请填写宠物名称并选择类型' }
  }

  const pets = storageService.getCollection('pets')
  const petData = {
    userId,
    name: normalizedName,
    type,
    breed: breed.trim(),
    gender: gender || 'unknown',
    ageMonths: Number(ageMonths) || 0,
    weight: Number(weight) || 0,
    remark: remark.trim()
  }
  const index = petId ? pets.findIndex((pet) => pet._id === petId && pet.userId === userId) : -1

  if (petId && index < 0) {
    return { success: false, message: '宠物不存在或无权编辑' }
  }

  if (index >= 0) {
    pets[index] = { ...pets[index], ...petData }
    storageService.setCollection('pets', pets)
    return { success: true, pet: pets[index] }
  }

  const pet = { _id: `pet_${Date.now()}_${petSequence++}`, ...petData }
  pets.push(pet)
  storageService.setCollection('pets', pets)
  return { success: true, pet }
}

module.exports = {
  getCurrentUser,
  getPetsByUserId,
  getAddressesByUserId,
  getPetById,
  savePet
}
