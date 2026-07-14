function isPhoneNumber(value) {
  return /^1\d{10}$/.test(value.trim())
}

module.exports = { isPhoneNumber }
