Page({
  data: {
    type: "sale",           // 默认仅出售
    elevator: false,
    community: "",
    area: "",
    floor: "",
    orientation: "",
    room: 1,
    hall: 1,
    kitchen: 1,
    bath: 1,
    priceRent: "",
    priceSale: "",
    negotiable: false,
    payMethods: [],
    numList: [1,2,3,4,5,6,7,8,9],
    images: [],    // 图片临时路径数组
    video: ''      // 视频临时路径（这里需要逗号）
  },

  // 出租/出售单选框变化
  onTypeChange(e) {
    this.setData({ type: e.detail.value })
  },

  // 电梯房多选（单选用checkbox模拟）
  onElevatorChange(e) {
    this.setData({ elevator: e.detail.value.length > 0 })
  },

  // 小区输入
  onCommunityInput(e) {
    this.setData({ community: e.detail.value })
  },

  onAreaInput(e) {
    this.setData({ area: e.detail.value })
  },

  onFloorInput(e) {
    this.setData({ floor: e.detail.value })
  },

  onOrientationInput(e) {
    this.setData({ orientation: e.detail.value })
  },

  onRentPriceInput(e) {
    this.setData({ priceRent: e.detail.value })
  },

  onSalePriceInput(e) {
    this.setData({ priceSale: e.detail.value })
  },

  onNegotiableChange(e) {
    this.setData({ negotiable: e.detail.value.length > 0 })
  },

  onPayChange(e) {
    this.setData({ payMethods: e.detail.value })
  },

  // 户型 picker 选择
  setRoom(e) {
    this.setData({ room: this.data.numList[e.detail.value] })
  },
  setHall(e) {
    this.setData({ hall: this.data.numList[e.detail.value] })
  },
  setKitchen(e) {
    this.setData({ kitchen: this.data.numList[e.detail.value] })
  },
  setBath(e) {
    this.setData({ bath: this.data.numList[e.detail.value] })
  },

  // 上传图片
  chooseImage() {
    wx.chooseMedia({
      count: 9,
      mediaType: ['image'],
      success: (res) => {
        const tempFiles = res.tempFiles.map(f => f.tempFilePath);
        this.setData({
          images: (this.data.images || []).concat(tempFiles)
        });
      }
    });
  },

  // 上传视频
  chooseVideo() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['video'],
      success: (res) => {
        this.setData({
          video: res.tempFiles[0].tempFilePath
        });
      }
    });
  },

  // 删除图片
  deleteImage(e) {
    const index = e.currentTarget.dataset.index;
    let images = this.data.images;
    images.splice(index, 1);
    this.setData({ images });
  },

  // 删除视频
  deleteVideo() {
    this.setData({ video: '' });
  },

  // 提交房源
  submit() {
    const house = {
      type: this.data.type,
      elevator: this.data.elevator,
      community: this.data.community,
      area: this.data.area,
      floor: this.data.floor,
      orientation: this.data.orientation,
      layout: {
        room: this.data.room,
        hall: this.data.hall,
        kitchen: this.data.kitchen,
        bath: this.data.bath
      },
      price: {
        rent: this.data.priceRent,
        sale: this.data.priceSale
      },
      negotiable: this.data.negotiable,
      payMethods: this.data.payMethods,
      images: this.data.images,
      video: this.data.video
    }

    const app = getApp();
    app.globalData.houseList.push(house);
    wx.setStorageSync('houseList', app.globalData.houseList);

    wx.showToast({ title: "提交成功", icon: "success" });
    setTimeout(() => {
      wx.navigateBack();
    }, 1500);
  }
})