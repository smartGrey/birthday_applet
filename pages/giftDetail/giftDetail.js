var util = require('../../utils/util.js');
var app=getApp();
Page({
	data:{
		giftDetail:null,
		statusBarHeight: null,
		topBarShowStyle:""
	},
	onLoad() {
		this.setData({
			statusBarHeight: wx.getSystemInfoSync()['statusBarHeight'],
			giftDetail: app.giftList[app.whichcategory].list[app.whichgift]
		});
	},
	pageScroll:function(e){
		if (e.detail.scrollTop > 320) {
			this.setData({
				topBarShowStyle: "display:inline-block"
			});
		} else {
			this.setData({
				topBarShowStyle: "display:none"
			});
		}
	},
	copyLink: function (e) {
		wx.setClipboardData({
			data: this.data.giftDetail.link[e.currentTarget.dataset.index],
			success: function (res) {
				wx.showToast({
					title: '链接已复制',
					icon:"success",
					duration:2000
				});
			}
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
	back:function() {
		wx.navigateBack({
			delta: 1,
		})
	},
	onShareAppMessage: function () {
		return util.shareWhichPage(getCurrentPages());
	},
})