import type { RequestConfig, RequestOptions } from '@@/plugin-request/request';
import { history } from '@umijs/max';
import { message, notification } from 'antd';

import Cookies from 'react-cookies';
import { stringify } from 'querystring';
import { UUIDUtils } from '@/util/uuidUtils';
import { isArray } from 'lodash';

// 错误处理方案： 错误类型
enum ErrorShowType {
  SILENT = 0,
  WARN_MESSAGE = 1,
  ERROR_MESSAGE = 2,
  NOTIFICATION = 3,
  ROLE_PERMISSIONS = 4,
  AUTO_LOGIN = 5,
  REDIRECT = 9,
}

// 与后端约定的响应数据格式
interface ResponseStructure {
  success: boolean;
  data: any;
  errorCode?: number;
  errorMessage?: string;
  showType?: ErrorShowType;
}

const platformApiUrl = (url: string) => {
  if (url.includes('api')) {
    return url;
  }
  return `/api/pos4cloud/${url}/`;
};

export function initResData(res: { [key: string]: any; data: any; columns?: string[] }) {
  const { data: dataInRes, columns } = res;
  if (isArray(dataInRes) && isArray(columns)) {
    let keyIdx = -1;
    let idIdx = -1;
    columns.forEach((e, idx) => {
      if (e === 'lid') {
        idIdx = idx;
      } else if (e === 'key') {
        keyIdx = idx;
      }
    });
    // 压缩传输，要进行转换
    res.data = dataInRes.map((row, index) => {
      const rowObj: { [key: string]: any } = {
        key: `${index}${`${new Date().getTime()}${index + Math.random()}`}`,
      };
      if (keyIdx === -1 && idIdx !== -1) {
        rowObj.key = row[idIdx];
      }
      row.forEach((col: any, colIdx: number) => {
        rowObj[columns[colIdx]] = col;
      });
      return rowObj;
    });
    delete res.columns;
  }
  return { ...res };
}

/**
 * @name 错误处理
 * pro 自带的错误处理， 可以在这里做自己的改动
 * @doc https://umijs.org/docs/max/request#配置
 */
export const errorConfig: RequestConfig = {
  timeout: 1000 * 30, // 30s超时
  // 错误处理： umi@3 的错误处理方案。
  errorConfig: {
    // 错误抛出
    errorThrower: (res) => {
      const {
        success,
        data,
        errorCode,
        errorMessage,
        showType = ErrorShowType.SILENT,
      } = res as unknown as ResponseStructure;

      // 权限
      // if (showType == ErrorShowType.ROLE_PERMISSIONS) {
      //   console.log('报错', showType, errorMessage, res);
      //   return;
      // }

      if (!success && [ErrorShowType.AUTO_LOGIN].includes(showType)) {
        // Token 失效，清除登录信息并跳转到登录页
        Cookies.remove('tokenName');
        Cookies.remove('tokenValue');
        Cookies.remove('tokenTimeout');
        Cookies.remove('roleKes');

        const { search, pathname } = window.location;
        // 避免重复跳转
        if (window.location.pathname !== '/user/login') {
          history.replace({
            pathname: '/user/login',
            search: stringify({
              redirect: pathname + search,
            }),
          });
        }

        // 不抛出错误，避免未处理的 rejection
        return;
      }
    },
    // 错误接收及处理
    errorHandler: (error: any, opts: any) => {
      if (opts?.skipErrorHandler) throw error;
      // 我们的 errorThrower 抛出的错误。
      if (error.name === 'BizError') {
        const errorInfo: ResponseStructure | undefined = error.info;
        if (errorInfo) {
          const { errorMessage, errorCode } = errorInfo;
          switch (errorInfo.showType) {
            case ErrorShowType.SILENT:
              // do nothing
              break;
            case ErrorShowType.WARN_MESSAGE:
              message.warning(errorMessage);
              break;
            case ErrorShowType.ERROR_MESSAGE:
              message.error(errorMessage);
              break;
            case ErrorShowType.NOTIFICATION:
              notification.open({
                description: errorMessage,
                message: errorCode,
              });
              break;
            case ErrorShowType.REDIRECT:
            case ErrorShowType.AUTO_LOGIN:
              // 清除登录信息并跳转到登录页
              Cookies.remove('tokenName');
              Cookies.remove('tokenValue');
              Cookies.remove('tokenTimeout');
              Cookies.remove('roleKes');
              history.replace('/user/login');
              break;
            default:
              message.error(errorMessage);
          }
        }
      } else if (error.response) {
        // Axios 的错误
        // 请求成功发出且服务器也响应了状态码，但状态代码超出了 2xx 的范围
        message.error(`Response status:${error.response.status}`);
      } else if (error.request) {
        // 请求已经成功发起，但没有收到响应
        message.error('没有响应，请重试！');
      } else {
        // 发送请求时出了点问题
        message.error('请求失败，请重试！');
      }
    },
  },

  // 请求拦截器
  requestInterceptors: [
    (config: RequestOptions) => {
      const tokenName = config?.data?.tokenName || Cookies.load('tokenName');
      const tokenValue = config?.data?.tokenValue || Cookies.load('tokenValue');

      if (!isEmpty(tokenName) && !isEmpty(tokenValue)) {
        config.headers = { ...config.headers, [tokenName as string]: tokenValue as string };
      }
      // 拦截请求配置，进行个性化处理。
      const url = platformApiUrl(config?.url || '');

      if ((!isEmpty(config.data) || isObject(config.data)) && !url.includes('/cloud/proxy')) {
        config.data = { ...config.data, devId: UUIDUtils.getUUID(), sid: UUIDUtils.getSid() };
      }

      return { ...config, url };
    },
  ],

  // 响应拦截器
  responseInterceptors: [
    (response) => {
      if (response.data instanceof Blob) {
        const data = response.data as any;
        data.disposition = response.headers['content-disposition'];
        return response;
      }

      // 拦截响应数据，进行个性化处理
      const { data } = response as unknown as ResponseStructure;
      initResData(response.data as { [key: string]: any; data: any; colunms: any });
      unzipResultData(data);

      return response;
    },
  ],
};
