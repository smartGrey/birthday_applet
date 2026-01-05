var util = require('../../utils/util.js');
var app=getApp();
Page({
	data:{
		nowQuestion: 0,
		questions:[
			[
				{
					systemWords: [
						"现在是小荔枝问答时间",
						"第一问：“ta的性别是？”"
					],
					model: 0,
					anwser: [
						{ content: "男性", ifSelected: false },
						{ content: "女性", ifSelected: false }
					]
				},
				{
					systemWords: [
						"ta的年龄是？"
					],
					model: 0,
					anwser: [
						{ content: "0-15 岁", ifSelected: false },
						{ content: "16-20 岁", ifSelected: false },
						{ content: "21-25 岁", ifSelected: false },
						{ content: "26-30 岁", ifSelected: false },
						{ content: "31-40 岁", ifSelected: false },
						{ content: "41-55 岁", ifSelected: false },
						{ content: "56-65 岁", ifSelected: false },
						{ content: "66+ 岁", ifSelected: false }
					]
				},
				{
					systemWords: [
						"ta的职业是？"
					],
					model: 0,
					anwser: [
						{ content: "学生", ifSelected: false },
						{ content: "教师/公务员/办公室", ifSelected: false },
						{ content: "作家画家演员/自由职业者", ifSelected: false },
						{ content: "司机/空姐/出差狂", ifSelected: false },
						{ content: "服务员/工人/体力", ifSelected: false },
						{ content: "退休", ifSelected: false },
						{ content: "其他", ifSelected: false }
					]
				},
				{
					systemWords: [
						"你和ta的关系是？"
					],
					model: 0,
					anwser: [
						{ content: "长辈", ifSelected: false },
						{ content: "孩子", ifSelected: false },
						{ content: "朋友", ifSelected: false },
						{ content: "爱人", ifSelected: false },
						{ content: "自己", ifSelected: false },
						{ content: "其他", ifSelected: false }
					]
				},
				{
					systemWords: [
						"你想在什么时候送礼物呢？"
					],
					model: 0,
					anwser: [
						{ content: "生日", ifSelected: false },
						{ content: "节日", ifSelected: false },
						{ content: "纪念日", ifSelected: false },
						{ content: "婚恋", ifSelected: false },
						{ content: "日常", ifSelected: false }
					]
				},
				{
					systemWords: [
						"ta有些什么爱好呢",
						"或者ta平时都喜欢些什么？"
					],
					model: 1,
					anwser: [
						{ content: "化妆", ifSelected: false },
						{ content: "运动", ifSelected: false },
						{ content: "汽车", ifSelected: false },
						{ content: "手办", ifSelected: false },
						{ content: "户外", ifSelected: false },
						{ content: "游戏", ifSelected: false },
						{ content: "冒险", ifSelected: false },
						{ content: "乐器", ifSelected: false },
						{ content: "文艺", ifSelected: false },
						{ content: "摆件", ifSelected: false },
						{ content: "数码", ifSelected: false },
						{ content: "食品", ifSelected: false },
						{ content: "DIY", ifSelected: false },
						{ content: "读书", ifSelected: false }
					]
				},
				// {
				// 	systemWords: [
				// 		"你更愿意选择什么价位的礼物呢"
				// 	],
				// 	model: 1,
				// 	anwser: [
				// 		{ content: "0-100", ifSelected: false },
				// 		{ content: "100-300", ifSelected: false },
				// 		{ content: "300-500", ifSelected: false },
				// 		{ content: "500-1000", ifSelected: false },
				// 		{ content: "1000-3000", ifSelected: false },
				// 		{ content: "3000-10000", ifSelected: false }
				// 	]
				// }
			],
			[
				{
					systemWords: [
						"现在是小荔枝问答时间",
						"第一问：“你的性别是？”"
					],
					model: 0,
					anwser: [
						{ content: "男性", ifSelected: false },
						{ content: "女性", ifSelected: false }
					]
				},
				{
					systemWords: [
						"你的年龄是？"
					],
					model: 0,
					anwser: [
						{ content: "0-15 岁", ifSelected: false },
						{ content: "16-20 岁", ifSelected: false },
						{ content: "21-25 岁", ifSelected: false },
						{ content: "26-30 岁", ifSelected: false },
						{ content: "31-40 岁", ifSelected: false },
						{ content: "41-55 岁", ifSelected: false },
						{ content: "56-65 岁", ifSelected: false },
						{ content: "66+ 岁", ifSelected: false }
					]
				},
				{
					systemWords: [
						"你的职业是？"
					],
					model: 0,
					anwser: [
						{ content: "学生", ifSelected: false },
						{ content: "教师/公务员/办公室", ifSelected: false },
						{ content: "作家画家演员/自由职业者", ifSelected: false },
						{ content: "司机/空姐/出差狂", ifSelected: false },
						{ content: "服务员/工人/体力", ifSelected: false },
						{ content: "退休", ifSelected: false },
						{ content: "其他", ifSelected: false }
					]
				},
				{
					systemWords: [
						"你有些什么爱好呢",
						"或者平时你都爱做些什么？"
					],
					model: 1,
					anwser: [
						{ content: "化妆", ifSelected: false },
						{ content: "运动", ifSelected: false },
						{ content: "汽车", ifSelected: false },
						{ content: "手办", ifSelected: false },
						{ content: "户外", ifSelected: false },
						{ content: "游戏", ifSelected: false },
						{ content: "冒险", ifSelected: false },
						{ content: "乐器", ifSelected: false },
						{ content: "文艺", ifSelected: false },
						{ content: "摆件", ifSelected: false },
						{ content: "数码", ifSelected: false },
						{ content: "食品", ifSelected: false },
						{ content: "DIY", ifSelected: false },
						{ content: "读书", ifSelected: false }
					]
				},
				// {
				// 	systemWords: [
				// 		"你更愿意选择什么价位的宝贝呢"
				// 	],
				// 	model: 1,
				// 	anwser: [
				// 		{ content: "0-100", ifSelected: false },
				// 		{ content: "100-300", ifSelected: false },
				// 		{ content: "300-500", ifSelected: false },
				// 		{ content: "500-1000", ifSelected: false },
				// 		{ content: "1000-3000", ifSelected: false },
				// 		{ content: "3000-10000", ifSelected: false }
				// 	]
				// }
			],
		],
		questionList:null,
		pointsStyleClass: [//最多20个问题
			"nowPoint",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			""
		],
		colors: [
			"rgb(97,121,255)",
			"rgb(255,164,97)",
			"rgb(143,219,154)",
			"rgb(255,97,97)"
		],
		maskSwitch:false
	},
	onShow(){
		this.setData({
			questionList: this.data.questions[parseInt(app.chooseGiftForWho)]
		});
		this.setData({
			nowQuestionContent: this.data.questionList[this.data.nowQuestion]
		});
	},
	optionTap:function(e){
		var index = e.currentTarget.dataset.index;
		var tempQuestionList=this.data.questionList;
		if (tempQuestionList[this.data.nowQuestion].model==0) {
			for (var i = 0; i < tempQuestionList[this.data.nowQuestion].anwser.length;i++) {
				tempQuestionList[this.data.nowQuestion].anwser[i].ifSelected = false;
			}
			var that=this;
			setTimeout(function(){
				that.nextBtn();
			},400);
		}
		tempQuestionList[this.data.nowQuestion].anwser[index].ifSelected = !tempQuestionList[this.data.nowQuestion].anwser[index].ifSelected;
		this.setData({
			questionList: tempQuestionList
		});
	},
	nextBtn: function () {
		for (var i = 0; i < this.data.questionList[this.data.nowQuestion].anwser.length;i++) {
			if (this.data.questionList[this.data.nowQuestion].anwser[i].ifSelected == true) {
				//设置下一个问题
				if (this.data.nowQuestion < this.data.questionList.length - 1) {
					this.showMask();
					//加页数
					this.setData({ nowQuestion: this.data.nowQuestion + 1 });
				} else if (this.data.nowQuestion == this.data.questionList.length - 1) {
					wx.redirectTo({
						url: "/pages/recommendResult/recommendResult"
					})
				}

				//控制下方圆点切换
				var tempPoints = this.data.pointsStyleClass;
				for (var i=0;i<tempPoints.length;i++) {
					tempPoints[i]="";
				}
				tempPoints[this.data.nowQuestion]="nowPoint";
				this.setData({
					pointsStyleClass:tempPoints,
					nowQuestionContent: this.data.questionList[this.data.nowQuestion]
				});
				return;
			}
		}
		wx:wx.showToast({
			title: '先选择一个答案吧~',
			icon: 'none',
			duration: 1200,
		})
	},
	lastQuestion: function () {
		this.showMask();

		this.setData({ nowQuestion: this.data.nowQuestion - 1 });
		if (this.data.nowQuestion == -1) {
			this.setData({ nowQuestion: 0 });
		}

		var tempPoints = this.data.pointsStyleClass;
		for (var i = 0; i < tempPoints.length; i++) {
			tempPoints[i] = "";
		}
		tempPoints[this.data.nowQuestion] = "nowPoint";
		this.setData({
			pointsStyleClass: tempPoints,
			nowQuestionContent: this.data.questionList[this.data.nowQuestion]
		});
	},
	showMask: function () {
		//控制白色蒙版
		this.setData({ maskSwitch: true });
		var that = this;
		setTimeout(function () {
			that.setData({ maskSwitch: false });
		}, 1300);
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
				if (tmX < 0) {//前进
					this.nextBtn();
				} else if (tmX > 0) {//后退
					if (this.data.nowQuestion ==0) {
						wx.navigateBack(1);
					} else {
						this.lastQuestion();
					}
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