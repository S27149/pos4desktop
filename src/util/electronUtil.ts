import { isElectron } from '@yd/api-pos4plugin/services/electron';
import Cookies from 'react-cookies';
import { getScStoreLocal } from '@yd/api-pos4plugin/services';
import { isEmpty } from 'lodash-es';
import type { HttpRequestOptions, HttpResponse } from '@/typings';

export const ElectronUtil = {
  /**
   * 最小化窗口
   */
  minimize: () => {
    if (!isElectron()) {
      return;
    }
    window.api.minimize();
  },
  /**
   * 退出程序
   */
  quit: () => {
    if (!isElectron()) {
      return;
    }
    window.api.quit();
  },
  /**
   * 是否为调试模式
   */
  isDev: () => {
    if (!isElectron()) {
      return true;
    }
    return window.api.isDev();
  },

  /**
   * 是否为调试模式
   */
  oem: () => {
    if (!isElectron()) {
      return  getScStoreLocal().then((res) => {
        const { data,  errorMessage } = res
        if(!isEmpty(data?.oem)){
          return data?.oem
        }
        if(!isEmpty(errorMessage)){
          const errorData=JSON.parse(errorMessage);
          if(!isEmpty(errorData?.oem)){
            return errorData.oem
          }
        }
        return 'nms'
      });
    }
    try {
      return window.api.oem();
    } catch (e) {
      return Promise.resolve('nms');
    }
  },

  /**
   * 回声，用于测试
   */
  echo: () => {
    if (!isElectron()) {
      return;
    }
    return window.api.echo();
  },
  /**
   * 关闭电脑
   */
  shutdown: () => {
    if (!isElectron()) {
      return;
    }
    return window.api.shutdown();
  },
  /**
   * 打开软键盘
   */
  openSoftKeyboard: () => {
    if (!isElectron()) {
      return;
    }
    return window.api.openSoftKeyboard();
  },
  /**
   * 设置配置参数
   * @param key 参数名
   * @param value 参数值
   */
  setConfig: (key: string, value: string) => {
    if (!isElectron()) {
      Cookies.save(key, value, {
        path: '/', // Cookie 可在整个站点范围内使用
        maxAge: 1000 * 60 * 60 * 24, // 有效期（秒）
      });
      return;
    }
    return window.api.setConfig(key, value);
  },
  /**
   * 获取配置参数
   * @param key 参数名
   * @param defaultValue 默认值
   */
  getConfig: async (key: string, defaultValue?: string) => {
    if (!isElectron()) {
      if ('apiServerIp' === key) {
        // return Promise.resolve('192.168.1.152');
        // return Promise.resolve('192.168.1.33');
        return Promise.resolve('192.168.1.66');
      }
      return Promise.resolve(Cookies.load(key) || defaultValue);
    }
    let value = await window.api.getConfig(key, defaultValue);
    return value
  },
  /**
   * 获取设备信息
   */
  device: () => {
    if (!isElectron()) {
      return Promise.resolve({ uuid: '-1' });
    }
    return window.api.device();
  },
  /**
   * 获取显示器列表
   */
  getDisplays: () => {
    if (!isElectron()) {
      return Promise.resolve([]);
    }
    if (!window.api?.getDisplays) {
      return Promise.resolve([]);
    }
    return window.api.getDisplays();
  },
  /**
   * 发送 HTTP 请求
   * @param options 请求配置
   */
  httpRequest: <T = any>(options: HttpRequestOptions): Promise<HttpResponse<T>> => {
    if (!isElectron()) {
      return Promise.resolve({ success: false, error: 'Not in Electron environment' });
    }
    if (!window.api?.httpRequest) {
      return Promise.resolve({ success: false, error: 'httpRequest API not available' });
    }
    return window.api.httpRequest<T>(options);
  },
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
  ): Promise<HttpResponse<T>> => {
    if (!isElectron()) {
      return Promise.resolve({ success: false, error: 'Not in Electron environment' });
    }
    if (!window.api?.httpPost) {
      return Promise.resolve({ success: false, error: 'httpPost API not available' });
    }
    return window.api.httpPost<T>(url, data, headers);
  },
  /**
   * 发送 GET 请求
   * @param url 请求地址
   * @param headers 请求头
   */
  httpGet: <T = any>(
    url: string,
    headers?: Record<string, string>,
  ): Promise<HttpResponse<T>> => {
    if (!isElectron()) {
      return Promise.resolve({ success: false, error: 'Not in Electron environment' });
    }
    if (!window.api?.httpGet) {
      return Promise.resolve({ success: false, error: 'httpGet API not available' });
    }
    return window.api.httpGet<T>(url, headers);
  },
};
