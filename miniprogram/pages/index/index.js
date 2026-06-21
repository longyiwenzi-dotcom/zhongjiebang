Page({
  // 跳转到房源列表
  goList() {
    wx.navigateTo({
      url: '/pages/list/list'
    })
  },

  // 跳转到录入房源
  goAdd() {
    wx.navigateTo({
      url: '/pages/add/add'
    })
  }
})