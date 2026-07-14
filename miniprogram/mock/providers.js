const providers = [
  {
    _id: 'provider_001',
    name: '小王',
    avatarText: '王',
    description: '养狗五年，有大型犬照顾经验。服务过程中会主动同步宠物状态。',
    rating: 4.9,
    orderCount: 128,
    tags: ['养宠5年', '可接大型犬', '有边牧经验'],
    serviceArea: '高新区',
    distance: 1.2,
    services: [
      { _id: 'service_001', name: '上门遛狗', category: 'dog_walking', price: 30, duration: 60 },
      { _id: 'service_002', name: '基础训练陪练', category: 'training', price: 80, duration: 60 }
    ],
    availableSlots: [
      { _id: 'slot_001', label: '7月15日 09:00', time: '2026-07-15 09:00' },
      { _id: 'slot_002', label: '7月15日 18:00', time: '2026-07-15 18:00' },
      { _id: 'slot_003', label: '7月16日 10:00', time: '2026-07-16 10:00' }
    ],
    reviews: [
      { _id: 'review_001', rating: 5, content: '很准时，遛狗过程中还发了视频。', tags: ['准时', '有耐心'] }
    ]
  },
  {
    _id: 'provider_002',
    name: '小李',
    avatarText: '李',
    description: '有三年猫咪照护经验，熟悉喂食、铲屎和陪玩流程。',
    rating: 4.8,
    orderCount: 96,
    tags: ['有猫咪经验', '可发送服务视频', '接受临时预约'],
    serviceArea: '高新区',
    distance: 2.6,
    services: [
      { _id: 'service_003', name: '上门喂猫', category: 'cat_feeding', price: 25, duration: 30 },
      { _id: 'service_004', name: '临时寄养', category: 'boarding', price: 70, duration: 1440 }
    ],
    availableSlots: [
      { _id: 'slot_004', label: '7月15日 12:00', time: '2026-07-15 12:00' },
      { _id: 'slot_005', label: '7月15日 19:00', time: '2026-07-15 19:00' },
      { _id: 'slot_006', label: '7月16日 09:30', time: '2026-07-16 09:30' }
    ],
    reviews: [
      { _id: 'review_002', rating: 5, content: '照顾得很细心，回家后猫咪状态很好。', tags: ['照顾细心', '回复及时'] }
    ]
  },
  {
    _id: 'provider_003',
    name: '安安宠物护理',
    avatarText: '安',
    description: '提供猫狗基础洗护与接送服务，预约前会先确认宠物情况。',
    rating: 4.7,
    orderCount: 72,
    tags: ['洗护经验丰富', '可宠物接送', '环境消毒'],
    serviceArea: '高新区',
    distance: 3.8,
    services: [
      { _id: 'service_005', name: '基础洗护', category: 'grooming', price: 68, duration: 90 },
      { _id: 'service_006', name: '宠物接送', category: 'pickup', price: 20, duration: 30 }
    ],
    availableSlots: [
      { _id: 'slot_007', label: '7月15日 14:00', time: '2026-07-15 14:00' },
      { _id: 'slot_008', label: '7月16日 11:00', time: '2026-07-16 11:00' }
    ],
    reviews: [
      { _id: 'review_003', rating: 4, content: '沟通及时，洗护后毛发很蓬松。', tags: ['回复及时', '照顾细心'] }
    ]
  }
]

module.exports = { providers }
