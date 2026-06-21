Page({
  // 进入出租筛选（传递类型）
  goRent() {
    wx.navigateTo({
      url: '/pages/search/search?type=rent'
    })
  },

  // 进入出售筛选
  goSale() {
    wx.navigateTo({
      url: '/pages/search/search?type=sale'
    })
  }
})