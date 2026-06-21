Page({
  data: {
    type: "rent",
    orientations: ['东','东南','南','西南','西','西北','北','东北'],
    selectedOrientations: [],

    // 弹窗控制
    showOrientation: false,
    showArea: false,
    showFloor: false,
    showRoom: false,
    showPopup: false,

    // 面积/楼层（纯输入，数字或空字符串）
    minArea: 0,
    maxArea: 500,
    minFloor: 0,
    maxFloor: 50,

    // 户型
    room: 1,
    hall: 1,
    kitchen: 1,
    bath: 1,
    numList: [1,2,3,4,5,6,7,8,9],

    elevator: false,
    community: ""
  },

  onLoad(options) {
    if (options.type) {
      this.setData({ type: options.type })
    }
  },

  // 出租/出售切换
  toggleType() {
    this.setData({ type: this.data.type === 'rent' ? 'sale' : 'rent' })
  },

  setCommunity(e) {
    this.setData({ community: e.detail.value })
  },

  toggleElevator() {
    this.setData({ elevator: !this.data.elevator })
  },

  // 弹窗控制
  openArea() { this.setData({ showArea: true, showPopup: true }) },
  openFloor() { this.setData({ showFloor: true, showPopup: true }) },
  openRoom() { this.setData({ showRoom: true, showPopup: true }) },
  openOrientation() { this.setData({ showOrientation: true, showPopup: true }) },

  closePopup() {
    this.setData({
      showArea: false,
      showFloor: false,
      showRoom: false,
      showOrientation: false,
      showPopup: false
    })
  },

  // 面积输入处理（修复空值变极值问题）
  onMinAreaInput(e) {
    let val = e.detail.value;
    if (val === '') {
      this.setData({ minArea: 0 });
    } else {
      let num = parseInt(val);
      this.setData({ minArea: isNaN(num) ? 0 : num });
    }
  },
  onMaxAreaInput(e) {
    let val = e.detail.value;
    if (val === '') {
      this.setData({ maxArea: 500 });
    } else {
      let num = parseInt(val);
      this.setData({ maxArea: isNaN(num) ? 500 : num });
    }
  },

  // 楼层输入处理
  onMinFloorInput(e) {
    let val = e.detail.value;
    if (val === '') {
      this.setData({ minFloor: 0 });
    } else {
      let num = parseInt(val);
      this.setData({ minFloor: isNaN(num) ? 0 : num });
    }
  },
  onMaxFloorInput(e) {
    let val = e.detail.value;
    if (val === '') {
      this.setData({ maxFloor: 50 });
    } else {
      let num = parseInt(val);
      this.setData({ maxFloor: isNaN(num) ? 50 : num });
    }
  },

  // 户型选择器
  setRoom(e) { this.setData({ room: this.data.numList[e.detail.value] }) },
  setHall(e) { this.setData({ hall: this.data.numList[e.detail.value] }) },
  setKitchen(e) { this.setData({ kitchen: this.data.numList[e.detail.value] }) },
  setBath(e) { this.setData({ bath: this.data.numList[e.detail.value] }) },

  // 朝向多选
  toggleOrientation(e) {
    const value = e.currentTarget.dataset.item;
    if (!value) return;
    let arr = this.data.selectedOrientations;
    if (arr.includes(value)) {
      arr = arr.filter(i => i !== value);
    } else {
      arr.push(value);
    }
    this.setData({ selectedOrientations: arr });
  },

  // 执行搜索
  doSearch() {
    const condition = {
      type: this.data.type,
      community: this.data.community,
      minArea: this.data.minArea,
      maxArea: this.data.maxArea,
      minFloor: this.data.minFloor,
      maxFloor: this.data.maxFloor,
      room: this.data.room,
      hall: this.data.hall,
      kitchen: this.data.kitchen,
      bath: this.data.bath,
      elevator: this.data.elevator,
      orientations: this.data.selectedOrientations
    }
    console.log("搜索条件:", condition)
    wx.showToast({ title: "条件已记录", icon: "none" })
  }
})