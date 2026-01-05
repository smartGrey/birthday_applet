var util = require('../../utils/util.js');
Page({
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
								mask: true
							})
						}
					});
				} else if (res.authSetting['scope.writePhotosAlbum'] == false) {
					wx.authorize({
						scope: "scope.writePhotosAlbum",
						success: function () {
							wx.saveImageToPhotosAlbum({
								filePath: "/imgs/serviceQrCode.jpg"
							})
						},
						fail: function (res) {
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
	saveEmailAddress: function () {
		wx.setClipboardData({
			data: "839379037@qq.com",
			success: function (res) {
				wx.showToast({
					title: '复制成功',
				});
			}
		});
	},
	savePhoneNum: function () {
		wx.setClipboardData({
			data: "13485336343",
			success: function (res) {
				wx.showToast({
					title: '复制成功',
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
	onShareAppMessage: function () {
		return util.shareWhichPage(getCurrentPages());
	},
})