var util = require('../../utils/util.js');
Page({
	data: {
		remindInfo: {
			message: false,
			phoneNum: null,
			email: false,
			emailAddress: null
		},
	},
	onLoad:function(){
		this.setData({
			remindInfo: wx.getStorageSync("remindInfo")
		});
	},
	swichOn: function (e) {
		if (e.currentTarget.dataset.way == "message") {
			this.setData({
				remindInfo: {
					message: true,
					phoneNum: this.data.remindInfo.phoneNum,
					email: this.data.remindInfo.email,
					emailAddress: this.data.remindInfo.emailAddress
				}
			});
		} else if (e.currentTarget.dataset.way == "email") {
			this.setData({
				remindInfo: {
					message: this.data.remindInfo.message,
					phoneNum: this.data.remindInfo.phoneNum,
					email:true,
					emailAddress: this.data.remindInfo.emailAddress
				}
			});
		}
	},
	swichOff: function (e) {
		if (e.currentTarget.dataset.way == "message") {
			if (this.data.remindInfo.phoneNum != ""&&this.data.remindInfo.phoneNum != null) {
				wx.showToast({
					title: '短信提醒取消',
					icon: 'success',
					duration: 2000
				});
			}
			this.setData({
				remindInfo: {
					message: false,
					phoneNum: null,
					email: this.data.remindInfo.email,
					emailAddress: this.data.remindInfo.emailAddress
				}
			});
		} else if (e.currentTarget.dataset.way == "email") {
			if (this.data.remindInfo.emailAddress != "" && this.data.remindInfo.emailAddress != null) {
				wx.showToast({
					title: '邮件提醒取消',
					icon: 'success',
					duration: 2000
				});
			}
			this.setData({
				remindInfo: {
					message: this.data.remindInfo.message,
					phoneNum: this.data.remindInfo.phoneNum,
					email: false,
					emailAddress: null
				}
			});
		}
		wx.setStorageSync("remindInfo",this.data.remindInfo)
	},
	input:function(e){
		if (e.target.dataset.way == "message") {
			this.setData({
				remindInfo: {
					message: this.data.remindInfo.message,
					phoneNum: e.detail.value,
					email: this.data.remindInfo.email,
					emailAddress: this.data.remindInfo.emailAddress
				}
			});
		} else if (e.target.dataset.way == "email") {
			this.setData({
				remindInfo: {
					message: this.data.remindInfo.message,
					phoneNum: this.data.remindInfo.phoneNum,
					email: this.data.remindInfo.email,
					emailAddress: e.detail.value
				}
			});
		}
	},
	submit: function (e) {
		if (e.detail.value.text == "") {
			wx.showToast({
				title: '还没有输入呢~',
				icon: 'none',
				duration: 2000
			});
		} else {
			if (e.target.dataset.way == "message") {
				wx.showToast({
					title: '已打开短信提醒',
					icon: 'success',
					duration: 2000
				});
			} else if (e.target.dataset.way == "email") {
				wx.showToast({
					title: '已打开邮件提醒',
					icon: 'success',
					duration: 2000
				});
			}
			var that = this;
			wx.setStorageSync("remindInfo", {
				message: that.data.remindInfo.message,
				phoneNum: that.data.remindInfo.phoneNum,
				email: that.data.remindInfo.email,
				emailAddress: that.data.remindInfo.email
			});
			//这里写提交的代码
			wx.showToast({
				title: '设置成功',
				icon: 'succee',
				duration: 2000
			});
		}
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
	onShareAppMessage: function () {
		return util.shareWhichPage(getCurrentPages());
	},
})