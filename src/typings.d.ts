declare module 'slash2';
declare module '*.css';
declare module '*.less';
declare module '*.scss';
declare module '*.sass';
declare module '*.svg';
declare module '*.png';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.gif';
declare module '*.bmp';
declare module '*.tiff';
declare module 'omit.js';
declare module 'numeral';
declare module '@antv/data-set';
declare module 'mockjs';
declare module 'react-fittext';
declare module 'bizcharts-plugin-slider';

declare const REACT_APP_ENV: 'test' | 'dev' | 'pre' | false;

export type SecondaryScreenPayload = Record<string, any>;

export interface HttpRequestOptions {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  data?: any;
  timeout?: number;
}

export interface HttpResponse<T = any> {
  success: boolean;
  status?: number;
  statusText?: string;
  headers?: Record<string, any>;
  data?: T;
  error?: string;
}

export interface ElectronApi {
  /**
   * 最小化窗口
   */
  minimize: () => void;
  /**
   * 退出程序
   */
  quit: () => void;
  /**
   * 是否为调试模式
   */
  isDev: () => Promise<boolean>;

  /**
   * 是否为自助点餐模式
   */
  isSelfOrder: () => Promise<boolean>;

  /**
   * 回声，用于测试
   */
  echo: () => Promise<boolean>;
  /**
   * 关闭电脑
   */
  shutdown: () => void;
  /**
   * 打开软键盘
   */
  openSoftKeyboard: () => void;
  /**
   * 获取oem信息
   */
  oem: () => Promise<string>;
  /**
   * 设置配置参数
   * @param key 参数名
   * @param value 参数值
   */
  setConfig: (key: string, value: string) => void;
  /**
   * 获取配置参数
   * @param key 参数名
   * @param defaultValue 默认值
   */
  getConfig: (key: string, defaultValue?: string) => Promise<string>;
  /**
   * 获取设备信息
   */
  device: () => Promise<{
    uuid: string;
    hostname?: string;
    manufacturer?: string;
    model?: string;
    platform?: string;
    version?: string;
    isVirtual?: boolean;
    networkInterfaces?: { name: string; ip: string; mac: string }[];
  }>;
  /**
   * 获取显示器列表
   */
  getDisplays: () => Promise<
    {
      id: number;
      bounds: { x: number; y: number; width: number; height: number };
      workArea: { x: number; y: number; width: number; height: number };
    }[]
  >;
  /**
   * 打开副屏窗口
   */
  openSecondScreen: (hashPath?: string) => Promise<boolean>;
  /**
   * 关闭副屏窗口
   */
  closeSecondScreen: () => Promise<boolean>;
  /**
   * 推送主屏数据到副屏
   */
  pushSecondScreen: (payload: SecondaryScreenPayload) => void;
  /**
   * 监听副屏收到的数据
   */
  onSecondScreenMessage: (
    callback: (payload: SecondaryScreenPayload) => void,
  ) => () => void;
  /**
   * 副屏加载完成后向主屏索取最新数据
   */
  notifySecondScreenReady: () => void;
  /**
   * 设置副屏目标地址
   */
  setSecondaryUrl: (url: string) => Promise<boolean>;
  /**
   * 发送 HTTP 请求
   * @param options 请求配置
   */
  httpRequest: <T = any>(options: HttpRequestOptions) => Promise<HttpResponse<T>>;
  /**
   * 发送 POST 请求
   * @param url 请求地址
   * @param data 请求数据
   * @param headers 请求头
   */
  httpPost: <T = any>(
    url: string,
    data?: any,
    headers?: Record<string, string>,
  ) => Promise<HttpResponse<T>>;
  /**
   * 发送 GET 请求
   * @param url 请求地址
   * @param headers 请求头
   */
  httpGet: <T = any>(
    url: string,
    headers?: Record<string, string>,
  ) => Promise<HttpResponse<T>>;
}

declare global {
  interface Window {
    api: ElectronApi;
  }
}

export {};
