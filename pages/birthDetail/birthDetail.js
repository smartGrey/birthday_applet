var app = getApp();
var util = require('../../utils/util.js');
Page({
        data: {
                birthDetail: {
                        name: "柳卓诚",
                        year: 1999,
                        month: 10,
                        date: 26,
                        relation: "自己",
                        relationPointColor: "#fff",
                        remark: "自己也需要记一下，到时候给自己买个礼物",
                        yearCn: "己亥年",
                        monthCn: "九月",
                        dateCn: "十八",
                        age: "19",
                        animal: "兔",
                        constellation: "天蝎座",
                        nearDay: 15,
                        ifAccordingToLunar: false
                },
                animalPicSrc: {
                        "鼠": "/imgs/animals/1.png",
                        "牛": "/imgs/animals/2.png",
                        "虎": "/imgs/animals/3.png",
                        "兔": "/imgs/animals/4.png",
                        "龙": "/imgs/animals/5.png",
                        "蛇": "/imgs/animals/6.png",
                        "马": "/imgs/animals/7.png",
                        "羊": "/imgs/animals/8.png",
                        "猴": "/imgs/animals/9.png",
                        "鸡": "/imgs/animals/10.png",
                        "狗": "/imgs/animals/11.png",
                        "猪": "/imgs/animals/12.png"
                },
                constellationPicSrc: {
                        "白羊座": "/imgs/constellation/1.png",
                        "处女座": "/imgs/constellation/2.png",
                        "金牛座": "/imgs/constellation/3.png",
                        "巨蟹座": "/imgs/constellation/4.png",
                        "魔羯座": "/imgs/constellation/5.png",
                        "射手座": "/imgs/constellation/6.png",
                        "狮子座": "/imgs/constellation/7.png",
                        "双鱼座": "/imgs/constellation/8.png",
                        "双子座": "/imgs/constellation/9.png",
                        "水瓶座": "/imgs/constellation/10.png",
                        "天秤座": "/imgs/constellation/11.png",
                        "天蝎座": "/imgs/constellation/12.png"
                }
        },
        onShow() {
                if (app.ifChangeBirth == true) {
                        wx.showToast({
                                title: '修改成功',
                                icon: "success",
                                duration: 2000
                        })
                        app.ifChangeBirth = false;
                } else if (app.ifAddBirth == true) {
                        wx.showToast({
                                title: '添加成功',
                                icon: 'succee',
                                duration: 2000
                        });
                        app.ifAddBirth = false;
                }
                var lunar = util.calendar.solar2lunar(app.tempBirthInfo.year, app.tempBirthInfo.month, app.tempBirthInfo.date);
                var tempAge = util.calculateAge(app.tempBirthInfo.year + "-" + app.tempBirthInfo.month + "-" + app.tempBirthInfo.date);
                var tempRelationPointColor = app.relations[app.relations.length - 1].color;
                for (var i = 0; i < app.relations.length; i++) {
                        if (app.tempBirthInfo.relation == app.relations[i].relation) {
                                tempRelationPointColor = app.relations[i].color;
                        }
                }
		var tempNearDay;
                if (app.tempBirthInfo.ifAccordingToLunar == true) {
                        var tempToSolar = util.calendar.lunar2solar(new Date().getFullYear(), lunar.lMonth, lunar.lDay);
                       	tempNearDay = util.calculateCountdownDay(tempToSolar.cMonth, tempToSolar.cDay);
		} else {
			tempNearDay = util.calculateCountdownDay(app.tempBirthInfo.month, app.tempBirthInfo.date);
		}
                this.setData({
                        birthDetail: {
                                name: app.tempBirthInfo.name,
                                year: app.tempBirthInfo.year,
                                month: app.tempBirthInfo.month,
                                date: app.tempBirthInfo.date,
                                relation: app.tempBirthInfo.relation,
                                relationPointColor: tempRelationPointColor,
                                remark: app.tempBirthInfo.remark,
                                ifAccordingToLunar: app.tempBirthInfo.ifAccordingToLunar,
                                yearCn: lunar.gzYear,
                                monthCn: lunar.IMonthCn,
                                dateCn: lunar.IDayCn,
                                age: tempAge,
                                animal: lunar.Animal,
                                constellation: lunar.astro,
                                nearDay: tempNearDay
                        }
                });
        },
        switch1Change: function(e) {
                var tempBirthList = wx.getStorageSync("userBirthList");
                var judge;
                for (var i = 0; i < tempBirthList.length; i++) {
                        judge = tempBirthList[i].year == app.tempBirthInfo.year &&
                                tempBirthList[i].month == app.tempBirthInfo.month &&
                                tempBirthList[i].date == app.tempBirthInfo.date &&
                                tempBirthList[i].name == app.tempBirthInfo.name &&
                                tempBirthList[i].relation == app.tempBirthInfo.relation &&
                                tempBirthList[i].remark == app.tempBirthInfo.remark;
                        if (judge) {
                                tempBirthList[i].ifAccordingToLunar = !tempBirthList[i].ifAccordingToLunar;
                                break;
                        }
                }
                wx.setStorageSync("userBirthList", tempBirthList);

                //重新计算倒数日
                var tempBirthDetail = this.data.birthDetail;
		var lunar = util.calendar.solar2lunar(tempBirthDetail.year, tempBirthDetail.month, tempBirthDetail.date);
		tempBirthDetail.ifAccordingToLunar = !tempBirthDetail.ifAccordingToLunar;
                if (tempBirthDetail.ifAccordingToLunar == true) {
                        var tempToSolar = util.calendar.lunar2solar(new Date().getFullYear(), lunar.lMonth, lunar.lDay);
                        tempBirthDetail.nearDay = util.calculateCountdownDay(tempToSolar.cMonth, tempToSolar.cDay);
                } else {
                        tempBirthDetail.nearDay = util.calculateCountdownDay(tempBirthDetail.month, tempBirthDetail.date);
                }
                this.setData({
                        birthDetail: tempBirthDetail
                });
        },
        deleteBirth: function() {
                var that = this;
                wx.showModal({
                        title: '提示',
                        content: '是否删除这个生日',
                        confirmText: "删除",
                        confirmColor: "#ff0000",
                        success(res) {
                                if (res.confirm) {
                                        that.doDelete();
                                        app.ifDeleteBirth = true;
                                        wx.navigateBack(1);
                                }
                        }
                })
        },
        doDelete: function() {
                var tempBirthList = wx.getStorageSync("userBirthList");
                var judge;
                for (var i = 0; i < tempBirthList.length; i++) {
                        judge = tempBirthList[i].year == this.data.birthDetail.year &&
                                tempBirthList[i].month == this.data.birthDetail.month &&
                                tempBirthList[i].date == this.data.birthDetail.date &&
                                tempBirthList[i].name == this.data.birthDetail.name &&
                                tempBirthList[i].relation == this.data.birthDetail.relation &&
                                tempBirthList[i].remark == this.data.birthDetail.remark;
                        if (judge) {
                                tempBirthList.splice(i, 1);
                                break;
                        }
                }
                wx.setStorageSync("userBirthList", tempBirthList);
        },
        changeBirth: function() {
                app.addBirthInfo = {
                        name: this.data.birthDetail.name,
                        date: this.data.birthDetail.year + "-" + this.data.birthDetail.month + "-" + this.data.birthDetail.date,
                        relation: this.data.birthDetail.relation,
                        remark: this.data.birthDetail.remark
                }
                wx.navigateTo({
                        url: "/pages/changeBirth/changeBirth"
                })
        },
        slidingBlockTouchStart: function(e) {
                this.time = 0;
                this.touchDotX = e.touches[0].pageX;
                this.touchDotY = e.touches[0].pageY;
                this.interval = setInterval(function() {
                        this.time++;
                }, 100);
        },
        slidingBlockTouchEnd: function(e) {
                let touchMoveX = e.changedTouches[0].pageX;
                let touchMoveY = e.changedTouches[0].pageY;
                let tmX = touchMoveX - this.touchDotX;
                let tmY = touchMoveY - this.touchDotY;
                if (this.time < 20) {
                        let absX = Math.abs(tmX);
                        let absY = Math.abs(tmY);
                        if (absX > 2 * absY && absX > 50) {
                                if (tmX > 0) { //左划
                                        wx.navigateBack(1);
                                }
                        }
                }
                clearInterval(this.interval);
                this.time = 0;
        },
        toPage: function(e) {
                util.toPage(e);
        },
        onShareAppMessage: function() {
                return util.shareWhichPage(getCurrentPages());
        },
})