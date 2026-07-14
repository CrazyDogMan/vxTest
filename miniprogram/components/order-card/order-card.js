Component({
  properties: {
    order: {
      type: Object,
      value: {}
    }
  },

  methods: {
    handleTap() {
      this.triggerEvent('tap', { orderId: this.properties.order._id })
    }
  }
})
