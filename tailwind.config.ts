/** @type {import('tailwindcss').Config} */
const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, i) => i + start);

const generateGridTemplate = (start: number, end: number) =>
  Object.fromEntries(range(start, end).map((i) => [i, `repeat(${i}, minmax(0, 1fr))`]));

const generateGridSpan = (start: number, end: number) =>
  Object.fromEntries(range(start, end).map((i) => [`span-${i}`, `span ${i} / span ${i}`]));

/** @type {import('tailwindcss').Config} */
module.exports = {
  // 这里给出了一份 taro 通用示例，具体要根据你自己项目的目录结构进行配置
  // 比如你使用 vue3 项目，你就需要把 vue 这个格式也包括进来
  // 不在 content glob表达式中包括的文件，在里面编写tailwindcss class，是不会生成对应的css工具类的
  content: [
    './public/index.html',
    './src/**/*.{html,js,ts,jsx,tsx}',
    '../../components/taro/src/**/*.{html,js,ts,jsx,tsx}',
    '../../components/lowcode/src/**/*.{html,js,ts,jsx,tsx}',
    '../../components/antd/src/**/*.{html,js,ts,jsx,tsx}',
    '@yd/api-common/src/styles/common-theme.scss',
  ],
  // 其他配置项 ...
  corePlugins: {
    // 小程序不需要 preflight，因为这主要是给 h5 的，如果你要同时开发多端，你应该使用 process.env.TARO_ENV 环境变量来控制它
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        primary: 'rgba(var(--primary-color) / <alpha-value>)',
        'primary-text': 'rgb(var(--primary-text-color) / <alpha-value>)',
        'primary-danger-color': `rgb(var(--primary-danger-color) / <alpha-value>)`,
      },
      padding: {
        full: '100%', // 你可以自定义 key 名，比如 full、full-p、p100 等
      },
      gridTemplateRows: generateGridTemplate(13, 48),
      gridTemplateColumns: generateGridTemplate(13, 48),
      gridRow: generateGridSpan(13, 48),
      gridColumn: generateGridSpan(13, 48),
    },
    screens: {
      xs: '480px', // 小屏幕手机
      sm: '640px', // 普通手机
      md: '768px', // 平板
      lg: '1024px', // 小型笔记本
      xl: '1280px', // 桌面设备
      '2xl': '1536px', // 超大屏幕
      '3xl': '1920px', // 全高清屏幕
      '4xl': '2560px', // 2K 屏幕
      '5xl': '3840px', // 4K 屏幕
    },
  },
};
