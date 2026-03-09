export default [
  {
    path: '/home',
    name: '首页',
    component: './Home',
    layout: false,
    // routes: [
    //   { path: '/home', redirect: '/home/index' },
    //   {
    //     path: '/home/index',
    //     component: './Home',
    //     name: '功能面板',
    //   },
    //   {
    //     path: '/home/mode/fast-food/receiving-orders/index',
    //     component: './Home/component/Mode/FastFood/pages/ReceivingOrders/index',
    //     name: '外卖接单',
    //   },
    // ],
  },

  { path: '/', redirect: '/home' },
  { path: '*', layout: false, component: './404' },
];
