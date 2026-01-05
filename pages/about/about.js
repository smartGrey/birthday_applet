var util = require('../../utils/util.js');
Page({
	data:{
		updateInfo: [//版本更新数据
			{
				versionNum: "1.2.0",
				time: "2019.6.4",
				list: [
					"增加了【按农历添加生日】的功能",
					"修复了一些细节上的小问题"
				]
			},
			{
				versionNum: "1.0.1",
				time: "2019.5.24",
				list: [
					"解决了【动画卡顿】的问题"
				]
			},
			{
				versionNum: "1.0.0",
				time: "2019.5.23",
				list: [
					"日历模块中增加了31个【节日标注】",
					"对【交互动画】及【性能】进行了优化",
					"新增了【礼物推荐】功能",
					"首页增加了【生日列表】的入口",
					"新增了【邮件】提醒方式"
				]
			}
		]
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