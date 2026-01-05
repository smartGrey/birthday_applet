var util = require('/utils/util.js');
App({
	addBirthInfo: {
		name: null,
		date: "点击选择日期",
		relation: "点击选择关系",
		remark: null
	},
	ifAddBirth:false,//有没有在添加页面添加
	ifDeleteBirth:false,
	ifChangeBirth:false,
	ifDeleteCollect:false,
	chooseGiftForWho:0,//0给别人选，1给自己选
	whichcategory:0,//跳到哪个大类
	whichgift: 0,//跳到哪个礼物
	remindInfo:{
		message:false,
		phoneNum:null,
		email: false,
		emailAddress:null
	},
	userInfo: {
		nickName: "未登录",
		headPic: "/imgs/tempHeadPic.png",
		gender: "",
		province: "",
		city: ""
	},
	listItem: [
		// {
		// 	picUrl: "/imgs/tempHeadPic.png",
		// 	title: "这是标题这是标题这是标题这是标题",
		// 	price: 360,
		// 	promulgator: "三星旗舰店",
		// 	recommend: 110,
		// 	view: 120,
		// 	ifStick: false
		// },
	],
	tempBirthInfo: {
		year: null,
		month: null,
		date: null,
		name: null,
		relation: null,
		remark: null,
		ifStick: null,
		ifAccordingToLunar:null
	},
	relations: [
		{ relation: "其他", color: "rgb(70,130,180)" },
		{ relation: "长辈", color: "rgb(139,69,19)" },
		{ relation: "孩子", color: "rgb(0,0,205)" },
		{ relation: "朋友", color: "rgb(0,200,0)" },
		{ relation: "爱人", color: "rgb(234,128,132)" },
		{ relation: "自己", color: "rgb(151,69,242)" },
	],
	onLaunch(){
		wx.setStorageSync("userCollectList", this.listItem);
		if (wx.getStorageSync("userInfo") != "") {
			var that = this;
			wx.getUserInfo({
				success: function (res) {
					var userInfo = res.userInfo;
					that.userInfo = {
						nickName: userInfo.nickName,
						headPic: userInfo.avatarUrl,
						gender: userInfo.gender,
						province: userInfo.province,
						city: userInfo.city
					}
					wx.setStorageSync("userInfo", that.userInfo);
				}
			})
		}
		if (wx.getStorageSync("remindInfo") != "") {
			this.remindInfo = wx.getStorageSync("remindInfo");
		}
	},
	giftList: [
		{
			category: "摆件",
			list: [
				{
					mainPic: "http://gd2.alicdn.com/imgextra/i3/1810856675/O1CN01k0UWv91zBCFsIdD0x_!!1810856675.jpg",
					name: "各种造型的思考者摆件",
					price: 174,
					heat: "10",
					shopName: "ANDI",
					viewNum: "565",
					detailPic: [
						"https://gd3.alicdn.com/imgextra/i3/1810856675/O1CN01k0UWv91zBCFsIdD0x_!!1810856675.jpg_400x400.jpg",
						"https://img.alicdn.com/imgextra/i2/1810856675/O1CN01KQKiXi1zBCGZLASzT_!!1810856675.jpg"
					],
					link: [
						"【思考者装饰摆件样板房间现代北欧家居不锈钢树脂人物客厅书房摆设】https://m.tb.cn/h.eegd9qx 点击链接，再选择浏览器咑閞；或復·制这段描述￥MlIYY3ahDNi￥后到淘♂寳♀",
						"https://m.tb.cn/h.eegd9qx"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i1/TB1mRNriNSYBuNjSspjYXF73VXa_M2.SS2_430x430q90.jpg",
					name: "一个可以悬浮的地球仪摆件",
					price: 166,
					heat: "1647",
					shopName: "斯弛尔德旗舰店",
					viewNum: "76794",
					detailPic: [
						"https://img.alicdn.com/imgextra/i1/2185915110/O1CN011ncQMhtFTXuOY53_!!2185915110.jpg",
						"https://img.alicdn.com/imgextra/i4/2185915110/TB2UGlBFACWBuNjy0FaXXXUlXXa_!!2185915110.jpg"
					],
					link: [
						"【六一儿童节生日礼物磁悬浮地球仪摆件家居饰品办公室客厅桌面摆设】https://m.tb.cn/h.eeJnNRh?sm=e3908f 点击链接，再选择浏览器咑閞；或復·制这段描述￥psLvY3cXz4k￥后到👉淘♂寳♀👈",
						"https://m.tb.cn/h.eeJnNRh?sm=e3908f"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i2/739710134/TB2UrD9uTJYBeNjy1zeXXahzVXa_!!739710134.jpg_430x430q90.jpg",
					name: "两种颜色拼接成的气球狗摆件",
					price: 69,
					heat: "6",
					shopName: "居饰工坊旗舰店",
					viewNum: "282",
					detailPic: [
						"https://img.alicdn.com/imgextra/i2/739710134/TB2Zn3_mnXYBeNkHFrdXXciuVXa_!!739710134.jpg",
						"https://img.alicdn.com/imgextra/i1/739710134/TB23pO4uGmWBuNjy1XaXXXCbXXa_!!739710134.jpg"
					],
					link: [
						"【北欧陶瓷气球狗装饰品摆件ins风动物创意客厅酒柜现代简约摆设】https://m.tb.cn/h.eeoQCJc 点击链接，再选择浏览器咑閞；或復·制这段描述￥tmgaY3aHQ8g￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeoQCJc"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i1/2705329346/TB2Zt.NnHGYBuNjy0FoXXciBFXa_!!2705329346.jpg_430x430q90.jpg",
					name: "会亮灯的香薰加湿器摆件",
					price: 159,
					heat: "4514",
					shopName: "midea美的睿骑专卖店",
					viewNum: "118404",
					detailPic: ["https://img.alicdn.com/imgextra/i2/2705329346/O1CN01q10Cyj2IuW784VC5E_!!2705329346.jpg",
						"https://img.alicdn.com/imgextra/i4/2705329346/O1CN01Ss3Ua22IuW77T28TA_!!2705329346.jpg",
						"https://img.alicdn.com/imgextra/i4/2705329346/O1CN01nRA90j2IuW9UekYdH_!!2705329346.jpg"
					],
					link: [
						"【美的香薰灯香薰机香薰加湿器熏香炉家用室内助眠精油插电卧室喷雾】https://m.tb.cn/h.e3JAGCJ 点击链接，再选择浏览器咑閞；或復·制这段描述￥ypcyY31NVyW￥后到淘♂寳♀",
						"https://m.tb.cn/h.e3JAGCJ"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i2/2184963456/O1CN01ms3Bwh1bOtJXbe1uH_!!0-item_pic.jpg_430x430q90.jpg",
					name: "可以香薰的迷你网红加湿器",
					price: 42,
					heat: "9500+",
					shopName: "joyroom慕谷专卖店",
					viewNum: "130030",
					detailPic: [
						"https://img.alicdn.com/imgextra/i1/2184963456/O1CN011bOtH1OKigDjp5B_!!2184963456.jpg",
						"https://img.alicdn.com/imgextra/i4/2184963456/O1CN011bOtH2I2b5n7K9J_!!2184963456.jpg",
						"https://img.alicdn.com/imgextra/i4/2184963456/O1CN011bOtH1h03YXiw7t_!!2184963456.jpg"
					],
					link: [
						"【加湿器迷你usb静音家用卧室孕妇婴儿小型办公室宿舍桌面学生便携式香薰网红款礼物车载喷雾空气清新器补水女】https://m.tb.cn/h.eeYLcgs 点击链接，再选择浏览器咑閞；或復·制这段描述￥DTq4Y31nqWN￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeYLcgs"
					]
				},
				{
					mainPic: "http://img.alicdn.com/bao/uploaded/i1/2785922113/O1CN01ARVuZT1RTnNavXQxQ_!!2785922113.jpg",
					name: "带灯的网红化妆镜",
					price: 49,
					heat: "4546",
					shopName: "百年羚旗舰店",
					viewNum: "159695",
					detailPic: [
						"https://img.alicdn.com/imgextra/i1/2785922113/O1CN01Sk48L31RTnNRKrVdF_!!2785922113.jpg",
						"https://img.alicdn.com/imgextra/i2/2785922113/O1CN010tA1kk1RTnNSRem0T_!!2785922113.jpg"
					],
					link: [
						"【化妆镜女台式led带灯宿舍桌面网红随身便携折叠补光小梳妆镜子】https://m.tb.cn/h.eeJ2ZCj 点击链接，再选择浏览器咑閞；或復·制这段描述￥xug9Y31MXRW￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeJ2ZCj"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i1/2093246983/O1CN01TULsqP21SGEv6RDkz_!!2093246983.png_430x430q90.jpg",
					name: "钢铁侠电影里的混沌摆永动机",
					price: 308.5,
					heat: "24",
					shopName: "布丁画艺旗舰店",
					viewNum: "451",
					detailPic: [
						"https://img.alicdn.com/imgextra/i4/2093246983/O1CN01GJBARZ21SGEsoNlJ3_!!2093246983.jpg",
						"https://img.alicdn.com/imgextra/i2/2093246983/O1CN01DODpVe21SGEv9WY9a_!!2093246983.jpg"
					],
					link: [
						"【钢铁侠混沌摆永动机永动摆件办公室家居装饰桌面摆件商务创意礼品】https://m.tb.cn/h.ee7PJlh?sm=5f79b7 点击链接，再选择浏览器咑閞；或復·制这段描述￥v4zoY3c3YPx￥后到👉淘♂寳♀👈",
						"https://m.tb.cn/h.ee7PJlh?sm=5f79b7"
					]
				}
			]
		},
		{
			category: "运动",
			list: [
				{
					mainPic: "https://img.alicdn.com/imgextra/i1/385132127/O1CN01W0cVpX1RaCw1GjQHr_!!385132127.jpg_430x430q90.jpg",
					name: "克莱汤普森签名篮球",
					price: 259,
					heat: "54",
					shopName: "安踏官方旗舰店",
					viewNum: "1045",
					detailPic: [
						"https://img.alicdn.com/imgextra/i1/385132127/O1CN015wrKqJ1RaCwpPwyxf_!!385132127.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i4/385132127/O1CN01dyfrvX1RaCwmbk6HE_!!385132127.jpg_430x430q90.jpg"
					],
					link: [
						"【安踏旗舰店室内室外比赛标准篮球KT个性街头篮球克莱汤普森签名球】https://m.tb.cn/h.e3oTo8M 点击链接，再选择浏览器咑閞；或復·制这段描述￥eInAYWAjkme￥后到淘♂寳♀",
						"https://m.tb.cn/h.e3oTo8M"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i1/1714128138/TB2YalZXkvoK1RjSZPfXXXPKFXa_!!1714128138.jpg_430x430q90.jpg",
					name: "支持NFC的多功能手环",
					price: 199,
					heat: "19694",
					shopName: "小米官方旗舰店",
					viewNum: "136126",
					detailPic: [
						"https://img.alicdn.com/imgextra/i4/1714128138/TB290NWXa6qK1RjSZFmXXX0PFXa_!!1714128138.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i4/1714128138/TB2A3xWXXzqK1RjSZFCXXbbxVXa_!!1714128138.jpg_430x430q90.jpg"
					],
					link: [
						"【小米手环3 NFC智能蓝牙男女款计步器微信天气心率睡眠监测手表】https://m.tb.cn/h.eeSrUzA 点击链接，再选择浏览器咑閞；或復·制这段描述￥q7exY315erH￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeSrUzA"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i3/684765000/TB2YVZ4aFkoBKNjSZFkXXb4tFXa_!!684765000.jpg_430x430q90.jpg",
					name: "耳机",
					price: 149,
					heat: "1226",
					shopName: "JBL官方旗舰店",
					viewNum: "10885",
					detailPic: [
						"https://img.alicdn.com/imgextra/i4/684765000/TB2Nfxtd7OWBuNjSsppXXXPgpXa_!!684765000.jpg_60x60q90.jpg",
						"//img.alicdn.com/imgextra/i1/684765000/TB2A0ttdWSWBuNjSsrbXXa0mVXa_!!684765000.jpg_60x60q90.jpg"
					],
					link: [
						"【JBL T180A立体声入耳式耳机 耳麦  带麦可通话 通用手机耳机】https://m.tb.cn/h.e3JHeyu 点击链接，再选择浏览器咑閞；或復·制这段描述￥BpEgY31hnd3￥后到淘♂寳♀",
						"https://m.tb.cn/h.e3JHeyu"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i4/3339689224/TB2ay2qd29TBuNjy1zbXXXpepXa_!!3339689224.jpg",
					name: "回头率超高的滑板",
					price: 400,
					heat: "11468",
					shopName: "dbh旗舰店",
					viewNum: "37235",
					detailPic: ["https://img.alicdn.com/imgextra/i4/3339689224/TB2ksjhd9CWBuNjy0FhXXb6EVXa_!!3339689224.jpg",
						"https://img.alicdn.com/imgextra/i1/3339689224/TB2P4Tzd1ySBuNjy1zdXXXPxFXa_!!3339689224.jpg",
						"https://img.alicdn.com/imgextra/i4/3339689224/O1CN01KHXRpH2I0do8jQJo3_!!0-item_pic.jpg_430x430q90.jpg"
					],
					link: [
						"【DBH滑板初学者青少年成人儿童男女生刷街四轮公路双翘专业滑板车】https://m.tb.cn/h.eeSLfa8 点击链接，再选择浏览器咑閞；或復·制这段描述￥DGeIY31eOLN￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeSLfa8 "
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i3/928750907/O1CN011IZRg2zM6TXf1nU_!!928750907.jpg_430x430q90.jpg",
					name: "可以折叠的围棋套装",
					price: 375,
					heat: "2296",
					shopName: "御圣运动户外专营店",
					viewNum: "5331",
					detailPic: [
						"https://img.alicdn.com/imgextra/i4/928750907/TB2G0QUfN1YBuNjy1zcXXbNcXXa_!!928750907.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i4/928750907/O1CN011IZRg2NxzZf6H0z_!!928750907.jpg_430x430q90.jpg"
					],
					link: [
						"【御圣围棋五子棋套装儿童学生折叠式木质棋盘成人初学者云子黑白棋】https://m.tb.cn/h.eeSvfYv 点击链接，再选择浏览器咑閞；或復·制这段描述￥MUMJY31RdF0￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeSvfYv"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i4/3491841361/TB1sRzEjBDH8KJjy1zeXXXjepXa_!!0-item_pic.jpg_430x430q90.jpg",
					name: "一款颜值超高的哑铃",
					price: 216,
					heat: "33899",
					shopName: "安美特运动户外旗舰店",
					viewNum: "267566",
					detailPic: [
						"https://img.alicdn.com/imgextra/i1/3491841361/TB2cvXujsrI8KJjy0FhXXbfnpXa_!!3491841361.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i1/3491841361/TB2OPTMh7fb_uJjSsrbXXb6bVXa_!!3491841361.jpg"
					],
					link: [
						"【哑铃男士健身家用20/30公斤特价亚玲锻炼器材可调节亚玲男一对】https://m.tb.cn/h.e3JtQr2 点击链接，再选择浏览器咑閞；或復·制这段描述￥8aaIY31SiB0￥后到淘♂寳♀",
						"https://m.tb.cn/h.e3JtQr2 "
					]
				},
				{
					mainPic: "//img.alicdn.com/imgextra/i1/TB12xUkJXXXXXclXFXXXXXXXXXX_!!0-item_pic.jpg_430x430q90.jpg",
					name: "可以随身携带的指力器",
					price: 29.92,
					heat: "4232",
					shopName: "迪卡侬旗舰店",
					viewNum: "5663",
					detailPic: [
						"https://img.alicdn.com/imgextra/i1/352469034/TB2aUNcepXXXXaJXXXXXXXXXXXX_!!352469034.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i2/352469034/TB2ChUUeXXXXXaQXpXXXXXXXXXX_!!352469034.jpg_430x430q90.jpg"
					],
					link: [
						"【迪卡侬 握力器专业练手力男士康复训练练手劲的器材指力训练CROA】https://m.tb.cn/h.eeYPTRH 点击链接，再选择浏览器咑閞；或復·制这段描述￥B0MEY319zuI￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeYPTRH"
					]
				}
			]
		},
		{
			category: "乐器",
			list: [
				{
					mainPic: "https://img.alicdn.com/imgextra/i1/2329653699/TB2LOMNdpzqK1RjSZSgXXcpAVXa_!!2329653699.jpg_430x430q90.jpg",
					name: "卡马吉他",
					price: 660,
					heat: "11216",
					shopName: "kepma旗舰店",
					viewNum: "37985",
					detailPic: [
						"http://qiniu.kepmaguitar.com/wp-content/uploads/2018/09/DSC_3242.jpg",
						"https://img.alicdn.com/imgextra/i2/2329653699/TB2KKgbbbJkpuFjy1zcXXa5FFXa_!!2329653699.jpg"
					],
					link: [
						"【卡马吉他民谣吉他卡玛初学入门新手41寸电箱木吉它初学者学生女男】https://m.tb.cn/h.e3M3VXu 点击链接，再选择浏览器咑閞；或復·制这段描述￥l45tYWz4Z1Y￥后到淘♂寳♀",
						"https://m.tb.cn/h.e3M3VXu"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i3/750489662/O1CN01mghSRM2LFFJS5REul_!!750489662.jpg_430x430q90.jpg",
					name: "尤克里里",
					price: 458,
					heat: "3205",
					shopName: "美邦乐器",
					viewNum: "10204",
					detailPic: [
						"https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i3/750489662/O1CN01yrSKkM2LFFJVMgO9D_!!750489662.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i2/750489662/O1CN01ubmVvD2LFFJVMaLZM_!!750489662.jpg"
					],
					link: [
						"【Rosen卢森单板尤克里里女男初学者儿童小吉他乌克丽丽入门ukulele】https://m.tb.cn/h.eeMbney 点击链接，再选择浏览器咑閞；或復·制这段描述￥09nYYWATzG1￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeMbney"
					]
				},
				{
					mainPic: "//img.alicdn.com/imgextra/i3/3021610629/O1CN01Ikng6W1GW7dV2pNL2_!!3021610629.jpg_430x430q90.jpg",
					name: "手卷钢琴",
					price: 836,
					heat: "50673",
					shopName: "音格格旗舰店",
					viewNum: "442939",
					detailPic: [
						"https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i1/3021610629/O1CN01JEiy8L1GW7dUC2h7b_!!3021610629.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i1/3021610629/O1CN01DfqwMh1GW7dSPjDl1_!!3021610629.jpg"
					],
					link: [
						"【音格格手卷电子钢琴便携式88键初学者成人家用键盘专业加厚版男女】https://m.tb.cn/h.eeYQEwJ 点击链接，再选择浏览器咑閞；或復·制这段描述￥HVMhY3185iX￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeYQEwJ"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i1/1872841386/TB2jFm.jtfJ8KJjy0FeXXXKEXXa_!!1872841386.jpg_430x430q90.jpg",
					name: "节拍器",
					price: 120,
					heat: "42861",
					shopName: "望瀛乐器专营店",
					viewNum: "26911",
					detailPic: ["https://img.alicdn.com/imgextra/i2/1872841386/O1CN01xrwB3t1M6pRXXH3jB_!!1872841386.jpg",
						"https://img.alicdn.com/imgextra/i4/1872841386/O1CN01WoNlX01M6pRZb03A7_!!1872841386.jpg"
					],
					link: [
						"【小天使妙事多机械节拍器钢琴吉他小提琴古筝通用节奏电子考级专用】https://m.tb.cn/h.eeJabN0 点击链接，再选择浏览器咑閞；或復·制这段描述￥rvOwY319fB6￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeJabN0"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i3/TB1GGT2HXXXXXXGXFXXXXXXXXXX_!!0-item_pic.jpg_430x430q90.jpg",
					name: "卡马调音器",
					price: 35,
					heat: "2130",
					shopName: "kepma旗舰店",
					viewNum: "2259",
					detailPic: [
						"https://img.alicdn.com/imgextra/i4/2329653699/TB2koKSbpXXXXXVXXXXXXXXXXXX_!!2329653699.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i1/2329653699/TB2mVCQbpXXXXbrXXXXXXXXXXXX_!!2329653699.jpg_430x430q90.jpg"
					],
					link: [
						"【卡马调音器原装民谣吉他调音器尤克里里通用古典电吉它校音器】https://m.tb.cn/h.e3zJQUR 点击链接，再选择浏览器咑閞；或復·制这段描述￥2rwqYWA4bDm￥后到淘♂寳♀",
						"https://m.tb.cn/h.e3zJQUR"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i1/3263459958/TB2QjA5XNYaK1RjSZFnXXa80pXa_!!3263459958.jpg_430x430q90.jpg",
					name: "空灵鼓",
					price: 280,
					heat: "1773",
					shopName: "黄兔兔旗舰店",
					viewNum: "8484",
					detailPic: [
						"https://img.alicdn.com/imgextra/i2/3263459958/TB2DhZNXQvoK1RjSZFNXXcxMVXa_!!3263459958.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i1/3263459958/TB2At.6XOLaK1RjSZFxXXamPFXa_!!3263459958.jpg_430x430q90.jpg"
					],
					link: [
						"【空灵鼓无忧鼓莲花鼓忘忧鼓钢舌鼓手碟鼓初学者打击乐器成人专业级】https://m.tb.cn/h.eeF03AX 点击链接，再选择浏览器咑閞；或復·制这段描述￥P8CgY3VHjKQ￥后到👉淘♂寳♀👈",
						"https://m.tb.cn/h.eeF03AX"
					]
				},
				{
					mainPic: "//img.alicdn.com/imgextra/i1/1133796251/O1CN01rUThqO1w30I70pb5t_!!1133796251.jpg_430x430q90.jpg",
					name: "陶笛",
					price: 298,
					heat: "4689",
					shopName: "伶吟旗舰店",
					viewNum: "13306",
					detailPic: [
						"https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i1/1133796251/O1CN01WJmGmC1w30I6hG09L_!!1133796251.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i1/1133796251/O1CN01QSNrib1w30I7i8ZyA_!!1133796251.jpg_430x430q90.jpg"
					],
					link: [
						"【伶吟陶笛十二12孔专业演奏埙乐器AC调初学送教学生入门中音材6淘】https://m.tb.cn/h.e3FBFHc 点击链接，再选择浏览器咑閞；或復·制这段描述￥ntZNY3VGRv8￥后到👉淘♂寳♀👈",
						"https://m.tb.cn/h.e3FBFHc"
					]
				}
			]
		},
		{
			category: "食品",
			list: [
				{
					mainPic: "https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i1/3325636643/O1CN01tnnV8X1ywXaopPzNW_!!3325636643.jpg_430x430q90.jpg",
					name: "零食大礼包",
					price: 120,
					heat: "16011",
					shopName: "彩虹口袋食品专营店",
					viewNum: "24749",
					detailPic: [
						"https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i3/3325636643/O1CN01IWtPwr1ywXaopSTPt_!!3325636643.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i1/3325636643/O1CN01hk39xk1ywXaw8AQpC_!!3325636643.jpg_430x430q90.jpg"
					],
					link: [
						"【六一儿童节礼物零食大礼包一箱整小吃女休闲小食品散装猪饲料网红】https://m.tb.cn/h.ee5KUME 点击链接，再选择浏览器咑閞；或復·制这段描述￥4wuaYWAw9OD￥后到淘♂寳♀",
						"https://m.tb.cn/h.ee5KUME"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i4/725677994/O1CN01R44wD728vIgEV6RUR_!!725677994.jpg_430x430q90.jpg",
					name: "三只松鼠蜜饯大礼包",
					price: 99,
					heat: "58817",
					shopName: "天猫超市",
					viewNum: "49509",
					detailPic: [
						"https://img.alicdn.com/imgextra/i4/725677994/TB2Nf8rdVuWBuNjSspnXXX1NVXa_!!725677994.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i2/725677994/O1CN01bUVrLc28vIfBpiqop_!!725677994.jpg_430x430q90.jpg"
					],
					link: [
						"【这个#聚划算团购#宝贝不错:三只松鼠 水果干礼包734g/6袋 零食蜜饯大礼包芒果干草莓干黄桃干(分享自@手机淘宝android客户端)】https://m.tb.cn/h.eeMreXm 点击链接，再选择浏览器咑閞；或復·制这段描述￥UgfdYWAzeQP￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeMreXm"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i2/619123122/O1CN01Kn7Umq1Yvv0PzMrag-619123122.jpg_430x430q90.jpg",
					name: "良品铺子零食大礼包",
					price: 78,
					heat: "96384",
					shopName: "良品铺子旗舰店",
					viewNum: "374766",
					detailPic: [
						"https://img.alicdn.com/imgextra/i1/619123122/O1CN01zvv7DZ1Yvv29Xnuao_!!619123122.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i4/619123122/O1CN01DN6hpr1Yvv0V2ANWW-619123122.jpg_430x430q90.jpg"
					],
					link: [
						"【这个#聚划算团购#宝贝不错:良品铺子零食大礼包肉食卤味整箱辣鸭脖鸭舌一箱休闲食品小吃散装(分享自@手机淘宝android客户端)】https://m.tb.cn/h.ee5FsZT 点击链接，再选择浏览器咑閞；或復·制这段描述￥1bLQYWAAJGU￥后到淘♂寳♀",
						"https://m.tb.cn/h.ee5FsZT"
					]
				},
				{
					mainPic: "//img.alicdn.com/imgextra/i4/877104952/TB2Y6TqxxWYBuNjy1zkXXXGGpXa_!!877104952.jpg_430x430q90.jpg",
					name: "德芙巧克力",
					price: 199,
					heat: "43871",
					shopName: "德芙官方旗舰店",
					viewNum: "42700",
					detailPic: ["https://img.alicdn.com/imgextra/i1/877104952/O1CN011mS3mOnkBdfo0SD_!!877104952.jpg_430x430q90.jpg",
						"//img.alicdn.com/imgextra/i2/877104952/O1CN012uIXvA1mS3qOiowV4_!!877104952.jpg_430x430q90.jpg"
					],
					link: [
						"【德芙巧克力2碗纯黑白牛奶排块士力架m豆脆香米喜糖果儿童节礼盒装】https://m.tb.cn/h.eeYPA2G 点击链接，再选择浏览器咑閞；或復·制这段描述￥E5KQY31PYVs￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeYPA2G"
					]
				},
				{
					mainPic: "//img.alicdn.com/imgextra/i2/2784739501/O1CN01zWTjB42K3VXjOnpkF_!!2784739501.jpg_430x430q90.jpg",
					name: "麦斯威尔咖啡",
					price: 120,
					heat: "33969",
					shopName: "麦斯威尔旗舰店",
					viewNum: "86241",
					detailPic: [
						"https://img.alicdn.com/imgextra/i3/2784739501/O1CN01YPtORv2K3VYAvScbq_!!2784739501.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i2/2784739501/O1CN01EzlRIo2K3VYMru2eF_!!2784739501.png"
					],
					link: [
						"【【旗舰店】麦斯威尔特浓咖啡100条考试速溶三合一咖啡粉特浓提神】https://m.tb.cn/h.eeYOK0k 点击链接，再选择浏览器咑閞；或復·制这段描述￥FWToY31OhDg￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeYOK0k"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i1/184783763/O1CN01Skb5ie1dfUv9rvHBu_!!184783763.jpg_430x430q90.jpg",
					name: "菊花茶",
					price: 50,
					heat: "57327",
					shopName: "艺福堂茗茶旗舰店",
					viewNum: "95380",
					detailPic: [
						"https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i4/184783763/O1CN01h5DTca1dfUvCikYPX_!!184783763.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/https://img.alicdn.com/imgextra/i4/184783763/O1CN01hAx8mW1dfUv2xKKTG_!!184783763.jpg_430x430q90.jpg"
					],
					link: [
						"【这个#聚划算团购#宝贝不错:艺福堂胎菊王新工艺菊博士胎菊特级正宗桐乡杭白菊花茶茶叶花草茶(分享自@手机淘宝android客户端)】https://m.tb.cn/h.eeYnaSg 点击链接，再选择浏览器咑閞；或復·制这段描述￥E8kRY31OxKw￥后到淘♂寳♀",
						"https://m.tb.cn/h.eeYnaSg"
					]
				},
				{
					mainPic: "https://img.alicdn.com/imgextra/i3/1761481772/O1CN01Gxcu2T1OxcK8SxLMR_!!1761481772.jpg_430x430q90.jpg",
					name: "RIO锐澳鸡尾酒套装",
					price: 150,
					heat: "25623",
					shopName: "rio锐澳旗舰店",
					viewNum: "74612",
					detailPic: [
						"https://img.alicdn.com/imgextra/i1/1761481772/O1CN01xUnAYY1OxcJs4qu28_!!1761481772.jpg_430x430q90.jpg",
						"https://img.alicdn.com/imgextra/i1/1761481772/O1CN01U3dT5w1OxcJr4Pas2_!!1761481772.jpg_430x430q90.jpg"
					],
					link: [
						"【这个#聚划算团购#宝贝不错:RIO锐澳鸡尾酒套装预调酒果酒洋酒3.8度经典275ml*6瓶正品整箱装(分享自@手机淘宝android客户端)】https://m.tb.cn/h.e3vUG4B 点击链接，再选择浏览器咑閞；或復·制这段描述￥QgcDY341HAo￥后到👉淘♂寳♀👈",
						"https://m.tb.cn/h.e3vUG4B"
					]
				}
			]
		}
	],
})