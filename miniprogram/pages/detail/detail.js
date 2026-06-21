const app = getApp()

Page({
  data: {
    house: null
  },

  onLoad(options) {
    const index = options.index
    const list = app.globalData.houseList || []
    if (list[index]) {
      this.setData({ house: list[index] })
    }
  }
})