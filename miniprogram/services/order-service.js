const storageService = require('./storage-service')

let orderSequence = 1

const statusLabels = {
  pending: '待接单',
  accepted: '已接单',
  in_service: '服务中',
  pending_review: '待评价',
  completed: '已完成',
  cancelled: '已取消'
}

const allowedTransitions = {
  pending: ['accepted', 'cancelled'],
  accepted: ['in_service', 'cancelled'],
  in_service: ['pending_review'],
  pending_review: ['completed'],
  completed: [],
  cancelled: []
}

function createOrder({ userId, provider, service, pet, slot, address, remark, contact }) {
  const orders = storageService.getCollection('orders')
  const order = {
    _id: `order_${Date.now()}_${orderSequence++}`,
    userId,
    providerId: provider._id,
    providerName: provider.name,
    serviceId: service._id,
    serviceName: service.name,
    petId: pet._id,
    petName: pet.name,
    appointmentTime: slot.time,
    address: address.fullAddress,
    amount: service.price,
    status: 'pending',
    remark: remark.trim(),
    contact: contact.trim(),
    createdAt: new Date().toISOString()
  }

  orders.unshift(order)
  storageService.setCollection('orders', orders)
  return order
}

function getOrdersByUserId(userId) {
  return storageService.getCollection('orders').filter((order) => order.userId === userId).map(formatOrder)
}

function getOrderById(orderId) {
  const order = storageService.getCollection('orders').find((item) => item._id === orderId)
  return order ? formatOrder(order) : null
}

function transitionOrderStatus(orderId, nextStatus) {
  const orders = storageService.getCollection('orders')
  const index = orders.findIndex((item) => item._id === orderId)
  const order = orders[index]
  if (!order || !allowedTransitions[order.status].includes(nextStatus)) {
    return { success: false, message: '当前订单状态不支持该操作' }
  }

  orders[index] = { ...order, status: nextStatus }
  storageService.setCollection('orders', orders)
  return { success: true, order: formatOrder(orders[index]) }
}

function formatOrder(order) {
  return {
    ...order,
    statusLabel: statusLabels[order.status] || '未知状态'
  }
}

module.exports = {
  createOrder,
  getOrdersByUserId,
  getOrderById,
  transitionOrderStatus
}
