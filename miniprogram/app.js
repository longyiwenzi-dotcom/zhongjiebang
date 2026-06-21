App({
  onLaunch() {
    wx.cloud.init({
      env: '你release',  // 如果有环境ID就填，没有则留空或填 'release'
      traceUser: true
    })
  }
})