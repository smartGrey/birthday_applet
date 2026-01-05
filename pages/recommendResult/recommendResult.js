var app = getApp();
var util = require('../../utils/util.js');
Page({
	data:{
		giftList: null,
		categoryLogo: {
			"摆件": {
				src: "/imgs/categoryLogo/1.png",
				backColor: "linear-gradient(to top right, rgb(150,255,195),rgb(90,200,140)); ",
				textColor:"rgb(80,190,130)"
			},
			"运动": {
				src: "/imgs/categoryLogo/2.png",
				backColor: "linear-gradient(to top right, #ff84aC,#dC444C)",
				textColor: "#d34043"
			},
			"乐器": {
				src: "/imgs/categoryLogo/3.png",
				backColor: "linear-gradient(to top right, #aaa,#000)",
				textColor: "#222"
			},
			"食品": {
				src: "/imgs/categoryLogo/4.png",
				backColor: "linear-gradient(to top right, #fd3,#d91); ",
				textColor: "#d91"
			}
		}
	},
	onLoad:function() {
		var tempGiftList = new Array();
		tempGiftList[0] = app.giftList[0].list[0];
		tempGiftList[1] = app.giftList[0].list[1];
		tempGiftList[2] = app.giftList[0].list[2];
		tempGiftList[3] = app.giftList[1].list[0];
		tempGiftList[4] = app.giftList[1].list[1];
		tempGiftList[5] = app.giftList[1].list[2];
		tempGiftList[6] = app.giftList[2].list[0];
		tempGiftList[7] = app.giftList[2].list[1];
		tempGiftList[8] = app.giftList[2].list[2];
		tempGiftList[9] = app.giftList[3].list[0];
		tempGiftList[10] = app.giftList[3].list[1];
		tempGiftList[11] = app.giftList[3].list[2];
		this.setData({
			giftList:app.giftList,
			partOfResult: tempGiftList
		});
	},
	toPage: function (e) {
		util.toPage(e);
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