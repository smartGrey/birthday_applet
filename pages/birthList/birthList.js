var util = require('../../utils/util.js');
var app = getApp(); 
Page({
	data:{
		birthList: null,
		todayMonth:0,
		todayDate:0,
		longPressListStyle:"",
		selectedBlockIndex:null,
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
		var tempList = wx.getStorageSync("userBirthList");
		var tempDate = new Date();
		for (var i = 0; i < tempList.length; i++) {
			if (tempList[i].month == this.data.todayMonth) {
				if (tempList[i].date == this.data.todayDate) {
					tempList[i].style = "background:rgba(255,97,97,0.3);";
				}
			}
			tempList[i].style += "border-left:10rpx solid " + app.relations[app.relations.length - 1].color + ";";
			for (var j=0;j<app.relations.length;j++) {
				if (tempList[i].relation == app.relations[j].relation) {
					tempList[i].style += "border-left:10rpx solid " + app.relations[j].color+";";
				}
			}
			tempList[i].index = i;
		}
		var that = this;
		wx.getSystemInfo({
			success(res) {
				that.data.windowWidth = res.windowWidth;
				that.data.windowHeight = res.windowHeight;
			}
		})
		this.setData({
			birthList: tempList,
			todayMonth: tempDate.getMonth() + 1,
			todayDate: tempDate.getDate(),
			userInfo: app.userInfo
		});
	},
	onShow() {
		if (app.ifDeleteBirth == true) {
			wx.showToast({
				title: '已删除',
				icon: 'success',
				duration: 2000
			});
			app.ifDeleteBirth = false;
		}
		this.onLoad();
	},
	tapBirth: function (e) {
		if (this.data.ifMenuShow==false) {
			app.tempBirthInfo = this.data.birthList[e.currentTarget.dataset.index];
			wx.navigateTo({
				url: "/pages/birthDetail/birthDetail"
			})
		}
	},
	longPress: function (e) {
		wx.vibrateShort();
		if (e.detail.x > (this.data.windowWidth /2)) {
			if (e.detail.y > (this.data.windowHeight - 110)) {
				this.setData({
					longPressListStyle: "transform-origin:right bottom;transform: scale(1,1);right:" + (this.data.windowWidth - e.detail.x+20) + "px;bottom:" + (this.data.windowHeight-e.detail.y+10) + "px;left:auto;top:auto;",
					transformOrigin: "transform-origin:right bottom;right:" + (this.data.windowWidth - e.detail.x + 20) + "px;bottom:" + (this.data.windowHeight - e.detail.y + 10) + "px;left:auto;top:auto;"
				});
			} else {
				this.setData({
					longPressListStyle: "transform-origin: right top;transform: scale(1,1);right:" + (this.data.windowWidth - e.detail.x + 20) + "px;top:" + (e.detail.y + 10) + "px;left:auto;bottom:auto;",
					transformOrigin: "transform-origin: right top;right:" + (this.data.windowWidth - e.detail.x + 20) + "px;top:" + (e.detail.y + 10)+ "px;left:auto;bottom:auto;"
				});
			}
		} else {
			if (e.detail.y > (this.data.windowHeight -110)) {
				this.setData({
					longPressListStyle: "transform-origin: left bottom;transform: scale(1,1);left:" + (e.detail.x + 20) + "px;bottom:" + (this.data.windowHeight - e.detail.y + 10) + "px;right:auto;top:auto;",
					transformOrigin: "transform-origin: left bottom;left:" + (e.detail.x +20)  + "px;bottom:" + (this.data.windowHeight - e.detail.y+10) + "px;right:auto;top:auto;"
				});
			} else {
				this.setData({
					longPressListStyle: "transform-origin: left top;transform: scale(1,1);left:" + (e.detail.x + 20)  + "px;top:" + (e.detail.y +10) + "px;right:auto;bottom:auto;",
					transformOrigin: "transform-origin: left top;left:" + (e.detail.x+20) + "px;top:" + (e.detail.y + 10) + "px;right:auto;bottom:auto;"
				});
			}
		}
		this.data.ifMenuShow = true;
		var tempList=this.data.birthList;
		tempList[e.currentTarget.dataset.index].style = "background:#ededed";
		this.setData({
			birthList:tempList,
			selectedBlockIndex: e.currentTarget.dataset.index
		});
	},
	deleteBirth: function () {
		var tempList = this.data.birthList;
		for (var i = 0; i < tempList.length; i++) {
			tempList[i].style = "background:#fff"
		}
		this.setData({
			longPressListStyle: "display:none;",
			birthList: tempList,
		});
		var that = this;
		wx.showModal({
			title: '提示',
			content: '是否删除这个生日',
			confirmText: "删除",
			confirmColor: "#ff0000",
			success(res) {
				if (res.confirm) {
					var tempList = that.data.birthList;
					tempList.splice(that.data.selectedBlockIndex,1);
					wx.setStorageSync("userBirthList", tempList);
					that.onLoad();
					wx.showToast({
						title: '已删除',
						icon: 'succee',
						duration: 2000
					});
				}
			}
		})
	},
	stickBirth:function() {
		var tempList = this.data.birthList;
		tempList[this.data.selectedBlockIndex].ifStick = !tempList[this.data.selectedBlockIndex].ifStick;
		this.setData({
			birthList: tempList,
			selectedBlockIndex: null
		});
		wx.setStorageSync("userBirthList", tempList);
	},
	slidingBlockTouchStart: function (e) {
		this.time = 0;
		this.touchDotX = e.touches[0].pageX;
		this.touchDotY = e.touches[0].pageY;
		this.interval = setInterval(function () {
			this.time++;
		}, 100);
		var tempList = this.data.birthList;
		for (var i = 0; i < tempList.length; i++) {
			if (tempList[i].month == this.data.todayMonth && tempList[i].date == this.data.todayDate) {
				tempList[i].style = "background:rgba(255,97,97,0.3)";
			} else {
				tempList[i].style = "background:#fff";
			}
			tempList[i].style += "border-left:10rpx solid " + app.relations[app.relations.length - 1].color + ";";
			for (var j = 0; j < app.relations.length; j++) {
				if (tempList[i].relation == app.relations[j].relation) {
					tempList[i].style += "border-left:10rpx solid " + app.relations[j].color + ";";
				}
			}
		}
		this.setData({
			longPressListStyle: "transform: scale(0,0);"+this.data.transformOrigin,
			birthList: tempList
		});
		var that=this;
		setTimeout(function () { that.data.ifMenuShow =false;},200);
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