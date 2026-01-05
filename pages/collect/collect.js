var app = getApp();
var util = require('../../utils/util.js');
Page({
	data: {
		collectList: null,
		longPressListStyle: "",
		selectedBlockIndex: null,
		transformOrigin: "",
		userInfo: {
			nickName: "未登录",
			headPic: "/imgs/tempHeadPic.png",
			gender: "",
			province: "",
			city: ""
		},
		ifMenuShow: false,
		windowWidth: null,
		windowHeight: null
	},
	onLoad(){
		this.setData({
			collectList: wx.getStorageSync("userCollectList"),
			userInfo: app.userInfo
		});
		var that = this;
		wx.getSystemInfo({
			success(res) {
				that.data.windowWidth = res.windowWidth;
				that.data.windowHeight = res.windowHeight;
			}
		})
	},
	tapCollection:function(){
		if (this.data.ifMenuShow == false) {
			wx.navigateTo({
				url: "/pages/giftDetail/giftDetail"
			});
		}
	},
	longPress: function (e) {
		wx.vibrateShort();
		if (e.detail.x > (this.data.windowWidth / 2)) {
			if (e.detail.y > (this.data.windowHeight - 60)) {
				this.setData({
					longPressListStyle: "transform-origin:right bottom;transform: scale(1,1);right:" + (this.data.windowWidth - e.detail.x + 20) + "px;bottom:" + (this.data.windowHeight - e.detail.y + 10) + "px;left:auto;top:auto;",
					transformOrigin: "transform-origin:right bottom;right:" + (this.data.windowWidth - e.detail.x + 20) + "px;bottom:" + (this.data.windowHeight - e.detail.y + 10) + "px;left:auto;top:auto;"
				});
			} else {
				this.setData({
					longPressListStyle: "transform-origin: right top;transform: scale(1,1);right:" + (this.data.windowWidth - e.detail.x + 20) + "px;top:" + (e.detail.y + 10) + "px;left:auto;bottom:auto;",
					transformOrigin: "transform-origin: right top;right:" + (this.data.windowWidth - e.detail.x + 20) + "px;top:" + (e.detail.y + 10) + "px;left:auto;bottom:auto;"
				});
			}
		} else {
			if (e.detail.y > (this.data.windowHeight - 60)) {
				this.setData({
					longPressListStyle: "transform-origin: left bottom;transform: scale(1,1);left:" + (e.detail.x + 20) + "px;bottom:" + (this.data.windowHeight - e.detail.y + 10) + "px;right:auto;top:auto;",
					transformOrigin: "transform-origin: left bottom;left:" + (e.detail.x + 20) + "px;bottom:" + (this.data.windowHeight - e.detail.y + 10) + "px;right:auto;top:auto;"
				});
			} else {
				this.setData({
					longPressListStyle: "transform-origin: left top;transform: scale(1,1);left:" + (e.detail.x + 20) + "px;top:" + (e.detail.y + 10) + "px;right:auto;bottom:auto;",
					transformOrigin: "transform-origin: left top;left:" + (e.detail.x + 20) + "px;top:" + (e.detail.y + 10) + "px;right:auto;bottom:auto;"
				});
			}
		}
		this.data.ifMenuShow = true;
		var tempList = this.data.collectList;
		tempList[e.currentTarget.dataset.index].style = "background:#ededed";
		this.setData({
			collectList: tempList,
			selectedBlockIndex: e.currentTarget.dataset.index
		});
	},
	deleteCollect: function () {
		var tempList = this.data.collectList;
		for (var i = 0; i < tempList.length; i++) {
			tempList[i].style = "background:#fff"
		}
		this.setData({
			longPressListStyle: "display:none;",
			collectListList: tempList,
			selectedBlockIndex: null
		});
		var that = this;
		wx.showModal({
			title: '提示',
			content: '是否删除这个收藏',
			confirmText: "删除",
			confirmColor: "#ff0000",
			success(res) {
				if (res.confirm) {
					var tempList = that.data.collectList;
					tempList.splice(that.data.selectedBlockIndex, 1);
					wx.setStorageSync("userCollectList", tempList);
					that.onLoad();
					wx.showToast({
						title: '已删除',
						icon: 'succee',
						duration: 2000
					});
					app.ifDeleteCollect = true;
				}
			}
		})
	},
	stickCollect: function () {
		var tempList = this.data.collectList;
		tempList[this.data.selectedBlockIndex].ifStick = !tempList[this.data.selectedBlockIndex].ifStick;
		this.setData({
			collectList: tempList,
			selectedBlockIndex: null
		});
		wx.setStorageSync("userCollectList", tempList);
	},
	slidingBlockTouchStart: function (e) {
		this.time = 0;
		this.touchDotX = e.touches[0].pageX;
		this.touchDotY = e.touches[0].pageY;
		this.interval = setInterval(function () {
			this.time++;
		}, 100);
		var tempList = this.data.collectList;
		for (var i = 0; i < tempList.length; i++) {
			tempList[i].style = "background:#fff"
		}
		this.setData({
			longPressListStyle: "transform: scale(0,0);" + this.data.transformOrigin,
			collectList: tempList
		});
		var that = this;
		setTimeout(function () { that.data.ifMenuShow = false; }, 200);
	},
	slidingBlockTouchEnd: function (e) {
		let touchMoveX = e.changedTouches[0].pageX;
		let touchMoveY = e.changedTouches[0].pageY;
		let tmX = touchMoveX - this.touchDotX;
		let tmY = touchMoveY - this.touchDotY;
		if (this.time < 20) {
			let absX = Math.abs(tmX);
			let absY = Math.abs(tmY);
			if (absX > 2 * absY && absX > 50) {
				if (tmX > 0) {//左划
					wx.navigateBack(1);
				}
			}
		}
		clearInterval(this.interval);
		this.time = 0;
	},
	toPage: function (e) {
		util.toPage(e);
	},
	onShareAppMessage: function () {
		return util.shareWhichPage(getCurrentPages());
	},
})