var app = getApp();
var util = require('../../utils/util.js');
Page({
	data: {
		remindInfo: {
			message: false,
			phoneNum: null,
			email: false,
			emailAddress: null
		},
		userInfo: {
			nickName: "未登录",
			headPic: "/imgs/tempHeadPic.png",
			gender: "",
			province: "",
			city: ""
		},
	},
	onShow() {
		this.setData({
			userInfo: app.userInfo,
			remindInfo: wx.getStorageSync("remindInfo")
		});
	},
	slidingBlockTouchStart: function (e) {
		this.time = 0;
		this.touchDotX = e.touches[0].pageX;
		this.touchDotY = e.touches[0].pageY;
		this.interval = setInterval(function () {
			this.time++;
		}, 100);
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
	logout:function(){
		var that=this;
		wx.showModal({
			title: '提示',
			content: '是否退出并清空缓存',
			confirmText: "退出",
			confirmColor: "#ff0000",
			success(res) {
				if (res.confirm) {
					wx.clearStorageSync();
					wx.clearStorageSync("userInfo");
					app.userInfo={
						nickName: "未登录",
						headPic: "/imgs/tempHeadPic.png",
						gender: "",
						province: "",
						city: ""
					};
					app.remindInfo = {
						message: false,
						phoneNum: null,
						email: false,
						emailAddress: null
					}
					that.setData({
						userInfo: app.userInfo,
						remindInfo: app.remindInfo
					});
					wx.showToast({
						title: '已退出',
						icon: 'success',
						duration: 2000
					})
				}
			}
		})
	},
	onShareAppMessage: function () {
		return util.shareWhichPage(getCurrentPages());
	},
})