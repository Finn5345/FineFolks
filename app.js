// app.js
App({
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
      }
    })
  },
  globalData: {
    userInfo: null,
    chatIcon: '/images/chat.png',
    updateCartCount: function() {
      const cart = wx.getStorageSync('cart') || [];
      const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
      
      // 更新所有頁面的購物車數量
      const pages = getCurrentPages();
      pages.forEach(page => {
        if (page && page.setData) {
          page.setData({ cartCount });
        }
      });
      
      // 確保 tabBar 存在並更新
      const currentPage = pages[pages.length - 1];
      if (currentPage && currentPage.getTabBar) {
        const tabBar = currentPage.getTabBar();
        if (tabBar) {
          tabBar.setData({ cartCount });
          tabBar.updateCartCount(); // 額外調用 tabBar 的更新方法
        }
      }
    }
  }
})
