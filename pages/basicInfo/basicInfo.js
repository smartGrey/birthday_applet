var app = getApp();
var util = require('../../utils/util.js');
Page({
	data: {
		birth:"暂无",
		age:"暂无",
		job:"暂无",
		sexArray:["男","女"],
		jobArray: ["学生", "互联网/IT", "餐饮行业", "设计师", "工人"],
		userInfo: {
			nickName: "未登录",
			headPic: "/imgs/tempHeadPic.png",
			gender: "",
			province: "",
			city: ""
		},
		todayDate:""
	},
	onShow() {
		this.setData({
			todayDate:new Date().getFullYear()+"-"+(new Date().getMonth()+1)+"-"+new Date().getDate(),
			birth: wx.getStorageSync("userBirth"),
			job: wx.getStorageSync("userJob"),
			age: wx.getStorageSync("userAge"),
			userInfo: {
				nickName: app.userInfo.nickName,
				headPic: app.userInfo.headPic,
				gender: app.userInfo.gender,
				province: util.getAreaChina.getChina(app.userInfo.province),
				city: util.getAreaChina.getChina(app.userInfo.city)
			}
		});
	},
	birthChange: function (e) {
		var age = util.calculateAge(e.detail.value);
		if (age==0) {
			age=" 0";
		}
		this.setData({
			birth: e.detail.value,
			age:age
		});
		wx.setStorageSync("userBirth", e.detail.value);
		wx.setStorageSync("userAge", age);
	},
	jobChange: function (e) {
		this.setData({
			job: this.data.jobArray[e.detail.value]
		});
		wx.setStorageSync("userJob", this.data.jobArray[e.detail.value]);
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