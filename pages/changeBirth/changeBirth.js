var app = getApp(); 
var util = require('../../utils/util.js');
Page({
        data: {
                addBirthInfo: {
                        name: null,
                        date: "点击选择日期",
                        relation: "点击选择关系",
                        remark: null
		},
		relationArray: null,
		ifLunar: false,
		switch1text: [
			"color:#444;font-weight:bold;",
			"color:#999;"
		]
        },
	onLoad() {
		var tempRelationArray = new Array();
		for (var i = 0; i < app.relations.length; i++) {
			tempRelationArray[i] = app.relations[i].relation;
		}
                this.setData({
                        addBirthInfo: {
				name: app.addBirthInfo.name,
				date: app.addBirthInfo.date,
				relation: app.addBirthInfo.relation,
				remark: app.addBirthInfo.remark
			},
			relationArray: tempRelationArray
                });
	},
	switch1Change: function (e) {
		this.setData({
			ifLunar: e.detail.value,
			switch1text: [
				this.data.switch1text[1],
				this.data.switch1text[0]
			]
		});
	},
        submit: function() {
                if (this.data.addBirthInfo.name == null || this.data.addBirthInfo.date == "点击选择日期") {
                        wx.showToast({
                                title: '请填写信息',
                                icon: 'none',
                                duration: 2000
                        })
                } else {
			this.doDelete();
                        var tempUserBirthList = wx.getStorageSync("userBirthList");
                        var tempUserYear = this.data.addBirthInfo.date.split("-")[0];
                        var tempUserMonth = parseInt(this.data.addBirthInfo.date.split("-")[1]);
			var tempUserDate = parseInt(this.data.addBirthInfo.date.split("-")[2]);
			if (this.data.ifLunar == true) {
				var lunar = util.calendar.lunar2solar(tempUserYear, tempUserMonth, tempUserDate);
				tempUserYear = lunar.cYear;
				tempUserMonth = lunar.cMonth;
				tempUserDate = lunar.cDay;
			}
                        if (tempUserBirthList == "") {
                                tempUserBirthList = [];
                        }
                        tempUserBirthList.push({
                                year: tempUserYear,
                                month: tempUserMonth,
                                date: tempUserDate,
				name:this.data.addBirthInfo.name,
				relation:this.data.addBirthInfo.relation,
                                remark: this.data.addBirthInfo.remark,
				ifStick: false,
				ifAccordingToLunar: this.data.ifLunar
			});
			app.tempBirthInfo = tempUserBirthList[tempUserBirthList.length - 1];
                        tempUserBirthList.sort(util.compareDate);
                        wx.setStorageSync("userBirthList", tempUserBirthList);
			app.ifChangeBirth=true;
			wx.navigateBack(1);
                }
        },
        addBirth: function(e) {
                var tempName = this.data.addBirthInfo.name;
                var tempDate = this.data.addBirthInfo.date;
                var tempRelation = this.data.addBirthInfo.relation;
                var tempRemark = this.data.addBirthInfo.remark;
                if (e.currentTarget.id == "name") {
                        tempName = e.detail.value;
                } else if (e.currentTarget.id == "date") {
                        tempDate = e.detail.value;
                } else if (e.currentTarget.id == "relation") {
                        tempRelation = this.data.relationArray[e.detail.value];
                } else if (e.currentTarget.id == "remark") {
                        tempRemark = e.detail.value;
                }
                this.setData({
                        addBirthInfo: {
                                name: tempName,
                                date: tempDate,
                                relation: tempRelation,
                                remark: tempRemark
                        }
                });
	},
	doDelete: function () {
		var tempBirthList = wx.getStorageSync("userBirthList");
		var judge;
		for (var i = 0; i < tempBirthList.length; i++) {
			judge = tempBirthList[i].year == app.tempBirthInfo.year
				&& tempBirthList[i].month == app.tempBirthInfo.month
				&& tempBirthList[i].date == app.tempBirthInfo.date
				&& tempBirthList[i].name == app.tempBirthInfo.name
				&& tempBirthList[i].relation == app.tempBirthInfo.relation
				&& tempBirthList[i].remark == app.tempBirthInfo.remark;
			if (judge) {
				tempBirthList.splice(i, 1);
				break;
			}
		}
		wx.setStorageSync("userBirthList", tempBirthList);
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
	none:function(){}
})