Component({
  properties: {
    provider: {
      type: Object,
      value: {}
    }
  },

  methods: {
    handleTap() {
      this.triggerEvent('tap', { providerId: this.properties.provider._id })
    }
  }
})
