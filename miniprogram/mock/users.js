const currentUser = {
  _id: 'user_001',
  nickname: 'CrazyDogMan',
  avatar: '',
  phone: '13800138000',
  role: 'customer',
  createdAt: '2026-07-14'
}

const pets = [
  {
    _id: 'pet_001',
    userId: 'user_001',
    name: '小七',
    type: 'dog',
    breed: '边境牧羊犬',
    gender: 'female',
    ageMonths: 6,
    weight: 10,
    remark: '精力旺盛，比较亲人'
  },
  {
    _id: 'pet_002',
    userId: 'user_001',
    name: '奶糖',
    type: 'cat',
    breed: '英短',
    gender: 'male',
    ageMonths: 18,
    weight: 4.5,
    remark: '对陌生人有些谨慎'
  }
]

const addresses = [
  {
    _id: 'address_001',
    userId: 'user_001',
    name: '陈先生',
    phone: '13800138000',
    fullAddress: '成都市高新区天府三街 88 号 2 栋 1602',
    isDefault: true
  },
  {
    _id: 'address_002',
    userId: 'user_001',
    name: '陈先生',
    phone: '13800138000',
    fullAddress: '成都市高新区锦城大道 66 号 1 栋 903',
    isDefault: false
  }
]

module.exports = { currentUser, pets, addresses }
