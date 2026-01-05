var util = require('../../utils/util.js');
Page({
	data:{
		qrCodeStyle:"display:none",
		feedBackText:"",
		textareaHeight:"",
		questionIndex:-1,//-1为问题弹窗关闭状态，非零为问题的序号
		questionList: [
			{ question: "「生日荔」一直在更新吗？", anwser: "是的。 我们一直在为「生日荔」加入新的功能，并且不断地优化性能，希望可以给你带来最好的体验~" },
			{ question: "「生日荔」都有哪些功能？", anwser: "「生日荔」有两个主要功能，这同时也是我们最希望帮你解决的问题。「生日荔」可以让你记录身边所有人的生日，并且帮助你选择到合适的礼物，欢迎使用哦~" },
			{ question: "「生日荔」有独立APP吗？", anwser: "没有。 为了方便使用，我们只选择了小程序作为载体。你可以随时在微信中搜索到「生日荔」，查询所有亲人和朋友的生日~" }
		]
	},
	showQuestionPopUpBox:function(e) {
		this.setData({
			questionIndex: e.currentTarget.dataset.index
		});
	},
	closeQuestionPopUpBox: function () {
		this.setData({
			questionIndex: -1
		});
	},
	showQrCode: function () {
		if (this.data.qrCodeStyle == "display:inline-block") {
			this.setData({
				qrCodeStyle: "display:none"
			});
		} else {
			this.setData({
				qrCodeStyle: "display:inline-block"
			});
		}
	},
	saveQrCode: function () {
		wx.vibrateShort();
		wx.getSetting({
			success(res) {
				if (res.authSetting['scope.writePhotosAlbum'] == undefined || res.authSetting['scope.writePhotosAlbum'] == true) {
					wx.saveImageToPhotosAlbum({
						filePath: "/imgs/serviceQrCode.jpg",
						fail: function (res) {
							wx.showToast({
								title: '您已拒绝授权，请截图后扫码',
								icon: 'none',
								duration: 2000,
								mask:true
							})
						}
					});
				} else if (res.authSetting['scope.writePhotosAlbum']==false) {
					wx.authorize({
						scope:"scope.writePhotosAlbum",
						success: function () {
							wx.saveImageToPhotosAlbum({
								filePath: "/imgs/serviceQrCode.jpg"
							})
						},
						fail:function(res){
							wx.showToast({
								title: '您已拒绝授权，请截图后扫码',
								icon: 'none',
								duration: 2000,
								mask: true
							})
						}
					});
				}
			}
		})
	},
	submitFeedBack:function(e){
		if (e.detail.value.text == "") {
			this.setData({
				textareaHeight: "280rpx;",
				textareaFocus: true
			});
			wx.showToast({
				title: '还没有输入呢~',
				icon: 'none',
				duration: 2000
			});
		} else {
			//这里写提交的代码
			wx.showToast({
				title: '提交成功',
				icon: 'succee',
				duration: 2000
			});
			this.setData({
				feedBackText: ""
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