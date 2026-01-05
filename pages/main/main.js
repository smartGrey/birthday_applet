var util = require('../../utils/util.js');
var app=getApp();
Page({
        data: {
		page: 0,//0-2
		centerMonth: 0,//1-12当前日历所在月
		centerYear: 0,//当前日历所在年
		centerDate: 0,//当前日历所在日
		centerMonthFirstDay:0,//0-6当前日历所在月的第一天是星期几
		ifSlideBlockBottom:1,//0日历滑块是在上边，1是在下边
		ifBirthListBtnShow:1,//全部生日按钮是否显示
		isSelected: 0,//0,1是否选中了日历中的日期
		lastSelected: 0,//0-41上一个选中的日历日期
		lastSelectedStyle: "",// 上一个选中的日历日期的样式
		selectedCellInformation:"",//选中日历日期的完整阴历和阳历
		selectedDate:"",//选中的日期在添加生日的时候用
		todayPerson:"这一天没有人过生日",//选中天过生日的人的名字
		todayPersonInformation: "快去添加吧~",//选中天过生日的人的备注
		birthList:null,//从app对象获取所有的生日列表
		collectList: null,//从app对象获取所有的收藏列表
		nearestName:"---",//倒数人的姓名
		nearestDays:"---",//倒数人的倒数天数
		todayMonthString:null,
		statusBarHeight:null,
		elementStyle: {
			todayCell: "background:rgb(248,104,106);color:#fff;",
			thisMonthCell: "background:transparent;color:rgb(255,97,97);",
			otherMonthCell: "background:transparent;color:rgb(195,195,195);",
			selectedCell: "background:rgb(253,225,225);color:rgb(255,97,97);",
			festivalCell: "background:transparent;color:rgb(200,50,90);",
			topBarTextStyle:[
				"color:#fff;",
				"color:#000",
				"color:#000"
			]
		},
		userInfo:{
			nickName: "",
			headPic: "",
			gender: "",
			province: "",
			city: "",
		},
		cellBlockAppear:true,
		checkedInfoAppear: true,
		initialYear: "2000-",
		slideImgUrl: [
			"/imgs/tempPic/tempPic1.jpg",
			"/imgs/tempPic/tempPic2.jpg",
			"/imgs/tempPic/tempPic3.jpg"
		],
		moreItem: null
	},
	onLoad() {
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
		//获取现在时间
		var nowDate = new Date();
		var nowDate2 = new Date();
		//设置中心年、月、日
		this.setData({
			centerYear: nowDate.getFullYear(),
			centerMonth: nowDate.getMonth() + 1,
			centerDate: nowDate.getDate(),
			centerMonthFirstDay: util.getMonthFirstDay(nowDate),
			statusBarHeight: wx.getSystemInfoSync()['statusBarHeight'],
			todayMonthString: nowDate2.getFullYear() + ":" + (nowDate2.getMonth() + 1),
			moreItem: tempGiftList
		});
		this.loadHomePageBackgroundAnimation();
	},
	onShow() {
		this.setData({
			birthList: wx.getStorageSync("userBirthList"),
			collectList: wx.getStorageSync("userCollectList")
		});
		if (wx.getStorageSync("userInfo")!="") {
			this.setData({
				userInfo: wx.getStorageSync("userInfo")
			});
		} else {
			this.setData({
				userInfo: app.userInfo
			});
		}
		this.loadHomeCountDown();
		this.blockLoad();
	},
	loadToday: function () {
		//获取现在时间
		var nowDate = new Date();
		var nowDate2 = new Date();
		//设置中心年、月、日
		this.setData({
			centerYear: nowDate.getFullYear(),
			centerMonth: nowDate.getMonth() + 1,
			centerDate: nowDate.getDate()
		});
		this.blockLoad();
	},
	login: function (e) {
		if (app.userInfo.nickName=="未登录") {
			this.setData({
				userInfo: {
					nickName: e.detail.userInfo.nickName,
					headPic: e.detail.userInfo.avatarUrl,
					gender: e.detail.userInfo.gender,
					province: e.detail.userInfo.province,
					city: e.detail.userInfo.city
				}
			});
			app.userInfo = this.data.userInfo;
			wx.setStorageSync("userInfo", this.data.userInfo);
		} else {
			wx.navigateTo({
				url: "/pages/basicInfo/basicInfo",
			})
		}
	},
	loadHomeCountDown:function(){
		//加载首页倒计时
		if (this.data.birthList == "") {//如果列表没有记录生日
			this.setData({
				nearestName: "最近没有朋友过生日",
				nearestDays: "快去添加吧~"
			});
		} else {
			this.setData({//先设置列表的第一个为最近生日
				nearestName: this.data.birthList[0].name,
				nearestDays: util.calculateCountdownDay(this.data.birthList[0].month, this.data.birthList[0].date)
			});
			app.tempBirthInfo = this.data.birthList[0];
			var nowDate = new Date();
			for (var i = 0; i < this.data.birthList.length; i++) {
				if (this.data.birthList[i].month > nowDate.getMonth() + 1 || this.data.birthList[i].month ==nowDate.getMonth() + 1&& this.data.birthList[i].date >= nowDate.getDate()) {
					this.setData({
						nearestName: this.data.birthList[i].name,
						nearestDays: util.calculateCountdownDay(this.data.birthList[i].month, this.data.birthList[i].date)
					});
					app.tempBirthInfo = this.data.birthList[i];
					break;
				}
			}
		}
	},
	cellTap: function (op) {
		if (this.data.ifSlideBlockBottom==1) {
			this.slidingBlockToTop();
		} else {//创建暂存块
			var tempBlock = this.data.nowBlock;
			var selectedIndex = op.currentTarget.dataset.index;
			var judgeMonth = tempBlock[selectedIndex].month - this.data.centerMonth;
			if (judgeMonth == -1 || judgeMonth==11) {//点击灰色的（上个月）
				var tempObj = { currentTarget: { dataset: { index: "0" } } }
				this.changeBlock(tempObj);
			} else if (judgeMonth == -11 || judgeMonth == 1) {//点击灰色的（下个月）
				var tempObj = { currentTarget: { dataset: { index: "1" } } }
				this.changeBlock(tempObj);
			} else {//点击这个月的
				var sSelectedCellText;
				if (this.data.isSelected == 0) {//一个都没选中
					this.setData({
						isSelected: 1,
						lastSelected: selectedIndex,
						lastSelectedStyle: tempBlock[selectedIndex].style
					});
					app.addBirthInfo = {
						name: null,
						date: this.data.initialYear + tempBlock[selectedIndex].month + "-" + tempBlock[selectedIndex].date,
						relation: null,
						remark: null
					}
					tempBlock[selectedIndex].style = this.data.elementStyle.selectedCell;
					//修改下方已选中的文本
					var lunar = util.calendar.solar2lunar(tempBlock[selectedIndex].year, tempBlock[selectedIndex].month, tempBlock[selectedIndex].date);
					sSelectedCellText = tempBlock[selectedIndex].year + "-" + tempBlock[selectedIndex].month + "-" + tempBlock[selectedIndex].date + "\xa0\xa0\xa0\xa0\xa0" + lunar.gzYear + "年" + lunar.IMonthCn + lunar.IDayCn;
					//显示生日详细信息
					if (tempBlock[selectedIndex].point != "") {
						for (var i = 0; i < this.data.birthList.length; i++) {
							if (this.data.birthList[i].month == tempBlock[selectedIndex].month && this.data.birthList[i].date == tempBlock[selectedIndex].date) {
								this.setData({
									todayPerson: this.data.birthList[i].name,
									todayPersonInformation: this.data.birthList[i].remark
								});
								app.tempBirthInfo = this.data.birthList[i];
							}
						}
					} else {
						this.setData({
							todayPerson: "这一天没有人过生日",
							todayPersonInformation: "快去添加吧~"
						});
					}
				} else {//有已经选中的
					if (this.data.lastSelected == selectedIndex) {//点击上次选中的
						tempBlock[selectedIndex].style = this.data.lastSelectedStyle;
						this.setData({
							isSelected: 0,
							lastSelected: 0,
							lastSelectedStyle: "",
							todayPerson: "这一天没有人过生日",
							todayPersonInformation: "快去添加吧~"
						});
						app.addBirthInfo = {
							name: null,
							date: "点击选择日期",
							relation: null,
							remark: null
						}
						//修改下方已选中的文本
						var lunar = util.calendar.solar2lunar(new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate());
						sSelectedCellText = new Date().getFullYear() + "-" + (new Date().getMonth() + 1) + "-" + new Date().getDate() + "\xa0\xa0\xa0\xa0\xa0" + lunar.gzYear + "年" + lunar.IMonthCn + lunar.IDayCn;
					} else {//点击另一个
						tempBlock[this.data.lastSelected].style = this.data.lastSelectedStyle;
						this.setData({
							isSelected: 1,
							lastSelected: selectedIndex,
							lastSelectedStyle: tempBlock[selectedIndex].style
						});
						app.addBirthInfo = {
							name: null,
							date: this.data.initialYear + tempBlock[selectedIndex].month + "-" + tempBlock[selectedIndex].date,
							relation: null,
							remark: null
						}
						tempBlock[selectedIndex].style = this.data.elementStyle.selectedCell;
						//修改下方已选中的文本
						var lunar = util.calendar.solar2lunar(tempBlock[selectedIndex].year, tempBlock[selectedIndex].month, tempBlock[selectedIndex].date);
						sSelectedCellText = tempBlock[selectedIndex].year + "-" + tempBlock[selectedIndex].month + "-" + tempBlock[selectedIndex].date + "\xa0\xa0\xa0\xa0\xa0" + lunar.gzYear + "年" + lunar.IMonthCn + lunar.IDayCn;
						//显示生日详细信息
						if (tempBlock[selectedIndex].point != "") {
							for (var i = 0; i < this.data.birthList.length; i++) {
								if (this.data.birthList[i].month == tempBlock[selectedIndex].month && this.data.birthList[i].date == tempBlock[selectedIndex].date) {
									this.setData({
										todayPerson: this.data.birthList[i].name,
										todayPersonInformation: this.data.birthList[i].remark
									});
									app.tempBirthInfo = this.data.birthList[i];
								}
							}
						} else {
							this.setData({
								todayPerson: "这一天没有人过生日",
								todayPersonInformation: "快去添加吧~"
							});
						}
					}
				}
				this.setData({
					nowBlock: tempBlock,
					selectedCellInformation: sSelectedCellText,
					checkedInfoAppear: !this.data.checkedInfoAppear
				});
			}
		}
	},
	blockLoad:function() {
		//暂存块
		var tempBlock = [
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" },
			{ year: 0, month: 0, date: 0, lc: "", ifSign: 0, style: "", point: "" }
		];
		var tempTodayDate = this.data.centerDate;
		var getMonthFirstDay = this.data.centerMonthFirstDay;
		var nowYear, nowMonth, nowDate, nowMonthCn, nowDateCn, nowCalendarObj;
		var oDate = new Date();
		for (var i = 0; i < 42; i++) {
			oDate = new Date();
			oDate.setDate(this.data.centerDate);
			oDate.setMonth(this.data.centerMonth - 1);
			oDate.setFullYear(this.data.centerYear);
			var tempDate = util.nowDayMove(getMonthFirstDay + (tempTodayDate--) - 1, oDate);
			nowYear = tempDate.getFullYear();
			nowMonth = tempDate.getMonth();
			nowDate = tempDate.getDate();
			tempBlock[i].year = nowYear;
			tempBlock[i].month = nowMonth+1;
			tempBlock[i].date = nowDate;
			nowCalendarObj = util.calendar.solar2lunar(nowYear, nowMonth + 1, nowDate);
			nowDateCn = nowCalendarObj.IDayCn;
			nowMonthCn = nowCalendarObj.IMonthCn;
			if (util.calendar.ifHasFestival(nowYear,nowMonth+1, nowDate, nowMonthCn, nowDateCn)) {
				tempBlock[i].lc = util.calendar.ifHasFestival(nowYear,nowMonth+1, nowDate, nowMonthCn, nowDateCn);
			} else {
				tempBlock[i].lc = nowDateCn;
			}
			//如果是今天
			if (tempBlock[i].month== this.data.centerMonth&&nowDate == new Date().getDate()&&nowMonth==new Date().getMonth()&&nowYear==new Date().getFullYear()) {
				tempBlock[i].style =this.data.elementStyle.todayCell;
			//如果是这个月
			} else if (tempBlock[i].month  == this.data.centerMonth) {
				if (tempBlock[i].lc == nowDateCn) {
					tempBlock[i].style = this.data.elementStyle.thisMonthCell;
				} else {
					tempBlock[i].style = this.data.elementStyle.festivalCell;
				}
			//如果不是这个月
			} else {
				tempBlock[i].style = this.data.elementStyle.otherMonthCell;
			}
			//给有生日的日期加点
			for (var j = 0; j < this.data.birthList.length;j++) {//遍历生日列表
				if (tempBlock[i].month == this.data.birthList[j].month && tempBlock[i].date == this.data.birthList[j].date) {
					tempBlock[i].point = app.relations[app.relations.length - 1].color;
					for (var k=0;k<app.relations.length;k++) {//遍历关系列表
						if (this.data.birthList[j].relation == app.relations[k].relation) {
							tempBlock[i].point = app.relations[k].color;
						}
					}
				}
			}
		}

		var lunar = util.calendar.solar2lunar(this.data.centerYear, this.data.centerMonth, this.data.centerDate);
		var sSelectedCellText = lunar.gzYear + "年 " + lunar.IMonthCn;
		if (this.data.centerYear == new Date().getFullYear() && this.data.centerMonth == new Date().getMonth() + 1) {
			//修改下方已选中的文本
			lunar = util.calendar.solar2lunar(this.data.centerYear, this.data.centerMonth, this.data.centerDate);
			sSelectedCellText = this.data.centerYear + "-" + this.data.centerMonth + "-" + this.data.centerDate + "\xa0\xa0\xa0\xa0\xa0" + lunar.gzYear + "年" + lunar.IMonthCn + lunar.IDayCn;
		}
		this.setData({
			nowBlock: tempBlock,
			selectedCellInformation: sSelectedCellText,
			cellBlockAppear: !this.data.cellBlockAppear,
			todayPerson: "这一天没有人过生日",
			todayPersonInformation: "快去添加吧~",
			checkedInfoAppear: !this.data.checkedInfoAppear
		});
		//显示生日详细信息
		if (this.data.centerMonth == new Date().getMonth() + 1) {
			for (var i = 0; i < this.data.birthList.length; i++) {
				if (this.data.birthList[i].month == this.data.centerMonth && this.data.birthList[i].date == new Date().getDate()) {
					this.setData({
						todayPerson: this.data.birthList[i].name,
						todayPersonInformation: this.data.birthList[i].remark
					});
				}
			}
		}
	},
	monthChange: function (e) {
		var tempYear = e.detail.value.split("-")[0];
		var tempMonth = parseInt(e.detail.value.split("-")[1]);
		var oTempDate = new Date();
		var tempDate=oTempDate.getDate();
		oTempDate.setFullYear(tempYear);
		oTempDate.setMonth(tempMonth-1);
		oTempDate.setDate(15);
		//设置中心年、月、日
		this.setData({
			centerYear: tempYear,
			centerMonth: tempMonth,
			centerDate: tempDate,
			centerMonthFirstDay: util.getMonthFirstDay(oTempDate)
		});
		this.blockLoad();
	},
	changeBlock: function (e) {//0-上个月，1-下个月
		var centerMonth = this.data.centerMonth;
		var centerYear = this.data.centerYear;
		if (e.currentTarget.dataset.index == "0") {
			centerMonth--;
			if (centerMonth == 0) {
				centerMonth = 12;
				centerYear--;
			}
		} else if (e.currentTarget.dataset.index=="1") {
			centerMonth++;
			if (centerMonth == 13) {
				centerMonth = 1;
				centerYear++;
			}
		}
		var tempDate = new Date();
		tempDate.setDate(15);
		tempDate.setMonth(centerMonth - 1);
		tempDate.setYear(centerYear);
		this.setData({
			centerDate: 15,
			centerYear: centerYear,
			centerMonth: centerMonth,
			centerMonthFirstDay: util.getMonthFirstDay(tempDate)
		});
		this.blockLoad();
	},
	slidingBlockTouchStart: function (e) {
		this.time = 0;
		this.touchDotX = parseInt(e.touches[0].pageX);
		this.touchDotY = parseInt(e.touches[0].pageY);
		this.interval = setInterval(function () {
			this.time++;
		}, 100);
	},
	slidingBlockTouchEnd: function (e) {
		this.ifTouchMoveEnd = false;
		let touchMoveX = e.changedTouches[0].pageX;
		let touchMoveY = e.changedTouches[0].pageY;
		let tmX = touchMoveX - this.touchDotX;
		let tmY = touchMoveY - this.touchDotY;
		if (this.time < 20) {
			let absX = Math.abs(tmX);
			let absY = Math.abs(tmY);
			if (absY > absX * 2 && absY > 40 && this.data.page == 0) {
				if (tmY < 0) {//上滑
					if (this.data.ifSlideBlockBottom == 1) {
						this.setData({
							slidingBlockPos: "bottom: 110rpx;",
							nearestStyle: "opacity:0",
							tabBarPos: 'bottom:0',
							smallTabBarStyle: "bottom:-100rpx",
							ifSlideBlockBottom: 0
						});
					}
				} else if (tmY > 0) {//下滑
					if (this.data.ifSlideBlockBottom == 0) {
						this.setData({
							slidingBlockPos: "bottom:-32%",
							nearestStyle: "opacity:1",
							tabBarPos: 'bottom:calc(-32% - 110rpx)',
							smallTabBarStyle: "bottom:50rpx",
							ifSlideBlockBottom: 1
						});
					}
				}
			}
		}
		clearInterval(this.interval);
		this.time = 0
	},
	pageSwiperChange: function (e) {
		var currentPage = e.detail.current;
		if (currentPage == 0) {
			if (this.data.ifSlideBlockBottom == 0) {
				var tabBarBottom = "bottom:0";
				var smallTabBarStyle = "bottom:-100rpx"
			} else {
				var tabBarBottom = 'bottom:calc(-32% - 110rpx)';
				var smallTabBarStyle = "bottom:50rpx"
			}
			this.setData({
				page: 0,
				tabBarPos: tabBarBottom,
				smallTabBarStyle: smallTabBarStyle,
				smallBackColorPos: "left:0;"
			});
		} else if (currentPage == 1) {
			this.setData({
				page: 1,
				tabBarPos: "bottom:0",
				smallTabBarStyle: "bottom:-100rpx",
				smallBackColorPos: "left:33.33%;"
			});
		} else if (currentPage == 2) {
			this.setData({
				page: 2,
				tabBarPos: "bottom:0",
				smallTabBarStyle: "bottom:-100rpx",
				smallBackColorPos: "left:66.66%;"
			});
		}
	},
	cellTableTouchStart: function (e) {
		this.time = 0;
		this.touchDotX = e.touches[0].pageX;
		this.touchDotY = e.touches[0].pageY;
		this.interval = setInterval(function () {
			this.time++;
		}, 100);
	},
	cellTableTouchEnd: function (e) {
		this.ifTouchMoveEnd = false;
		let touchMoveX = e.changedTouches[0].pageX;
		let touchMoveY = e.changedTouches[0].pageY;
		let tmX = touchMoveX - this.touchDotX;
		let tmY = touchMoveY - this.touchDotY;
		if (this.time < 20) {
			let absX = Math.abs(tmX);
			let absY = Math.abs(tmY);
			if (absX > 2 * absY && absX > 40) {
				if (tmX < 0) {//右滑
					var tempObj = { currentTarget: { dataset: { index: "1" } } }
					this.changeBlock(tempObj);
				} else if (tmX > 0) {//左划
					var tempObj = { currentTarget: { dataset: { index: "0" } } }
					this.changeBlock(tempObj);
				}
			}
			if (absY > absX * 2 && absY > 40 && this.data.page == 0) {
				if (tmY < 0) {//上滑
					if (this.data.ifSlideBlockBottom == 1) {
						this.setData({
							slidingBlockPos: "bottom: 110rpx;",
							nearestStyle: "opacity:0",
							tabBarPos: 'bottom:0',
							smallTabBarStyle: "bottom:-100rpx",
							ifSlideBlockBottom: 0
						});
					}
				} else if (tmY > 0) {//下滑
					if (this.data.ifSlideBlockBottom ==0) {
						this.setData({
							slidingBlockPos: "bottom:-32%",
							nearestStyle: "opacity:1",
							tabBarPos: 'bottom:calc(-32% - 110rpx)',
							smallTabBarStyle: "bottom:50rpx",
							ifSlideBlockBottom: 1
						});
					}
				}
			}
		}
		clearInterval(this.interval);
		this.time = 0;
	},
	cellTableTap: function () {
		if (this.data.ifSlideBlockBottom != 0) {
			this.slidingBlockToTop();
		}
	},
	cellLongPress: function (op) {
		if (this.data.ifSlideBlockBottom != 0) {
			this.slidingBlockToTop();
		} else {
			wx.vibrateShort();
			//创建暂存块
			var tempBlock = this.data.nowBlock;
			var selectedIndex = op.currentTarget.dataset.index;
			app.addBirthInfo = {
				name: null,
				date: this.data.initialYear + tempBlock[selectedIndex].month + "-" + tempBlock[selectedIndex].date,
				relation: null,
				remark: null
			}
			wx.navigateTo({
				url: "/pages/addBirth/addBirth"
			})
		}
	},
	clickTabBar: function (e) {
		this.setData({
			page: e.currentTarget.dataset.index
		});
	},
	shakeAndToPage: function (e) {
		wx.vibrateShort();
		this.toPage(e);
	},
	toPage: function (e) {
		util.toPage(e);
	},
	toBirthDetail: function () {
		wx.navigateTo({
			url: "/pages/birthDetail/birthDetail",
		})
	},
	showBirthListBtn:function(){
		if (this.data.ifBirthListBtnShow==0) {
			this.setData({ifBirthListBtnShow:1});
		} else if (this.data.ifBirthListBtnShow == 1) {
			this.setData({ ifBirthListBtnShow: 0 });
			var that=this;
			setTimeout(function () {
				that.setData({ ifBirthListBtnShow: 1 });
			}, 2500);
		}
	},
	slidingBlockToTop: function () {
		this.setData({
			slidingBlockPos: "bottom: 110rpx;",
			nearestStyle: "opacity:0",
			tabBarPos: 'bottom:0',
			smallTabBarStyle: "bottom:-100rpx",
			ifSlideBlockBottom: 0
		});
	},
	loadHomePageBackgroundAnimation: function () {
		var that = this;
		setTimeout(function () {
			that.setData({ floatElementShow5: true }); setTimeout(function () {
				that.setData({ floatElementShow2: true }); setTimeout(function () {
					that.setData({ floatElementShow10: true }); setTimeout(function () {
						that.setData({ floatElementShow6: true }); setTimeout(function () {
							that.setData({ floatElementShow1: true }); setTimeout(function () {
								that.setData({ floatElementShow7: true }); setTimeout(function () {
									that.setData({ floatElementShow4: true }); setTimeout(function () {
										that.setData({ floatElementShow8: true }); setTimeout(function () {
											that.setData({ floatElementShow3: true }); setTimeout(function () {
												that.setData({ floatElementShow9: true });
											}, 1300);
										}, 2000);
									}, 2000);
								}, 1000);
							}, 2000);
						}, 2000);
					}, 1000);
				}, 2000);
			}, 1900);
		}, 100);
	},
	onShareAppMessage: function () {
		return util.shareWhichPage(getCurrentPages());
	},
	none:function(){}
})