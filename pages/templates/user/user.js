Page({
	data: {
		userInfo: {
			nickName: "未登录",
			headPic: "/imgs/tempHeadPic.png",
			gender: "",
			province: "",
			city: ""
		},
	},
	onShow(){
		var app = getApp();
		this.setData({
			userInfo:app.userInfo
		});
	}
})