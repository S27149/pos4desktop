// https://umijs.org/config/
import { defineConfig } from '@umijs/max';
import { join, resolve } from 'path';
import defaultSettings from './defaultSettings';
import proxy from './proxy';
import routes from './routes';
import { readdirSync } from 'fs';

const { REACT_APP_ENV = 'dev' } = process.env;
const root = resolve(__dirname, '../../..');
const moduleNameMapper = {} as Record<string, any>;
// moduleNameMapper['lodash'] = 'lodash-es'; // 移除这个映射，让 lodash 和 lodash-es 分别使用
moduleNameMapper['@yd/api-pos4plugin'] = resolve(__dirname, '../src/mock-api/pos4plugin');
const initModuleNameMapper = (dir: string, pkgName: string) => {
  const subDirList = readdirSync(`${root}/${dir}`).filter((pkg: string) => pkg.charAt(0) !== '.');
  subDirList.forEach((subDir: string) => {
    const name = `${pkgName}-${subDir}`;
    moduleNameMapper[name] = `${root}/${dir}/${subDir}/src`;
  });
};
// initModuleNameMapper('components', '@yd/comp');

export default defineConfig({
  extraPostCSSPlugins: [require('tailwindcss'), require('autoprefixer')],
  alias: moduleNameMapper,
  outputPath: 'www',
  metas: [
    // {
    //   'http-equiv': 'Content-Security-Policy',
    //   content:
    //     "default-src 'self' data: https://ssl.gstatic.com 'unsafe-eval'; style-src 'self' 'unsafe-inline'; media-src *; img-src 'self' data: content:;",
    // },
    {
      name: 'format-detection',
      content: 'telephone=no',
    },
    {
      name: 'msapplication-tap-highlight',
      content: 'no',
    },
    {
      name: 'color-scheme',
      content: 'light dark',
    },
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1.0',
    },
  ],
  /**
   * @name 开启 hash 模式
   * @description 让 build 之后的产物包含 hash 后缀。通常用于增量发布和避免浏览器加载缓存。
   * @doc https://umijs.org/docs/api/config#hash
   */
  hash: true,
  /**
   * @name 兼容性设置
   * @description 设置 ie11 不一定完美兼容，需要检查自己使用的所有依赖
   * @doc https://umijs.org/docs/api/config#targets
   */
  targets: {
    ie: 11,
  },
  jsMinifier: 'terser',
  /**
   * @name 路由的配置，不在路由中引入的文件不会编译
   * @description 只支持 path，component，routes，redirect，wrappers，title 的配置
   * @doc https://umijs.org/docs/guides/routes
   */
  // umi routes: https://umijs.org/docs/routing
  routes,
  /**
   * @name 主题的配置
   * @description 虽然叫主题，但是其实只是 less 的变量设置
   * @doc antd的主题设置 https://ant.design/docs/react/customize-theme-cn
   * @doc umi 的theme 配置 https://umijs.org/docs/api/config#theme
   */
  theme: {
    // 如果不想要 configProvide 动态设置主题需要把这个设置为 default
    // 只有设置为 variable， 才能使用 configProvide 动态设置主色调
    // 自定义主题 token
  },
  /**
   * @name moment 的国际化配置
   * @description 如果对国际化没有要求，打开之后能减少js的包大小
   * @doc https://umijs.org/docs/api/config#ignoremomentlocale
   */
  ignoreMomentLocale: true,
  /**
   * @name 代理配置
   * @description 可以让你的本地服务器代理到你的服务器上，这样你就可以访问服务器的数据了
   * @see 要注意以下 代理只能在本地开发时使用，build 之后就无法使用了。
   * @doc 代理介绍 https://umijs.org/docs/guides/proxy
   * @doc 代理配置 https://umijs.org/docs/api/config#proxy
   */
  proxy: proxy[REACT_APP_ENV as keyof typeof proxy],
  /**
   * @name 快速热更新配置
   * @description 一个不错的热更新组件，更新时可以保留 state
   */
  fastRefresh: true,
  //============== 以下都是max的插件配置 ===============
  /**
   * @name 数据流插件
   * @@doc https://umijs.org/docs/max/data-flow
   */
  model: {},
  /**
   * 一个全局的初始数据流，可以用它在插件之间共享数据
   * @description 可以用来存放一些全局的数据，比如用户信息，或者一些全局的状态，全局初始状态在整个 Umi 项目的最开始创建。
   * @doc https://umijs.org/docs/max/data-flow#%E5%85%A8%E5%B1%80%E5%88%9D%E5%A7%8B%E7%8A%B6%E6%80%81
   */
  initialState: {},
  /**
   * @name layout 插件
   * @doc https://umijs.org/docs/max/layout-menu
   */
  title: '前台收银系统',
  layout: {
    locale: true,
    ...defaultSettings,
  },
  /**
   * @name moment2dayjs 插件
   * @description 将项目中的 moment 替换为 dayjs
   * @doc https://umijs.org/docs/max/moment2dayjs
   */
  moment2dayjs: {
    preset: 'antd',
    plugins: ['duration'],
  },
  // keepalive: [/./],
  keepalive: ['/function-panel/index'], // 👈 直接数组形式

  /**
   * @name 国际化插件
   * @doc https://umijs.org/docs/max/i18n
   */ /**
   * @name antd 插件
   * @description 内置了 babel import 插件
   * @doc https://umijs.org/docs/max/antd#antd
   */
  /**
   * @name 网络请求配置
   * @description 它基于 axios 和 ahooks 的 useRequest 提供了一套统一的网络请求和错误处理方案。
   * @doc https://umijs.org/docs/max/request
   */
  request: {},
  /**
   * @name 权限插件
   * @description 基于 initialState 的权限插件，必须先打开 initialState
   * @doc https://umijs.org/docs/max/access
   */
  access: {},
  /**
   * @name <head> 中额外的 script
   * @description 配置 <head> 中额外的 script
   */
  headScripts: [
    // 解决首次加载时白屏的问题
    {
      src: '/scripts/loading.js',
      async: true,
    },
    // { src: 'cordova.js', type: 'text/javascript' },
  ],
  //================ pro 插件配置 =================
  presets: ['umi-presets-pro'],
  /**
   * @name openAPI 插件的配置
   * @description 基于 openapi 的规范生成serve 和mock，能减少很多样板代码
   * @doc https://pro.ant.design/zh-cn/docs/openapi/
   */
  openAPI: [
    {
      requestLibPath: "import { request } from '@umijs/max'",
      // 或者使用在线的版本
      // schemaPath: "https://gw.alipayobjects.com/os/antfincdn/M%24jrzTTYJN/oneapi.json"
      schemaPath: join(__dirname, 'oneapi.json'),
      mock: false,
    },
    {
      requestLibPath: "import { request } from '@umijs/max'",
      schemaPath: 'https://gw.alipayobjects.com/os/antfincdn/CA1dOm%2631B/openapi.json',
      projectName: 'swagger',
    },
  ],
  mfsu: false,
  esbuildMinifyIIFE: true,
  requestRecord: {},
  chainWebpack(config: any) {
    // 处理 wasm 文件
    config.module
      .rule('wasm')
      .test(/\.wasm$/)
      .type('asset/resource');

    // 确保正确解析模块
    config.resolve.alias
      .set('@yd/api-pos4plugin', resolve(__dirname, '../src/mock-api/pos4plugin'))
      .set('rime-api.wasm', resolve(__dirname, '../node_modules/.pnpm/@zh-keyboard+pinyin@1.1.1/node_modules/@zh-keyboard/pinyin/data/rime-api.wasm'));

    return config;
  },
});
