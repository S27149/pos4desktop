import { isEmpty } from 'lodash';
import { ElectronUtil } from '@/util/electronUtil';
import { resolve } from 'path';

// 存储桶设置
export const getOssBucket = () => {
  const href = window.location.href;
  if (href.includes('gzjj.lmnsaas.') || href.includes('gzjjzhy.com')) {
    return 'https://photo-1355902778.cos.ap-guangzhou.myqcloud.com/';
  }
  return 'https://chain-pictures-01-1251303505.cos.ap-guangzhou.myqcloud.com/';
};

export const BaseImageUrl = getOssBucket();
export const Navigation = '/wechat/nav/';
export const Page = '/wechat/page/';

/**
 * 获取oss地址
 */
export const getOssUrl = (url: string) => {
  if (isEmpty(url)) {
    return '';
  }
  return `${BaseImageUrl}${url}`;
};

/**
 * 获取私有的oss地址
 */
export const getOssPrivateUrl = (url: string) => {
  if (isEmpty(url)) {
    return '';
  }
  // 判断当前域名是否包含gzjj.lmnsaas.
  if (window.location.href.includes('gzjj.lmnsaas.')) {
    const oss = 'https://photo-1355902778.cos.ap-guangzhou.myqcloud.com/';
    return `${oss}${url}`;
  }
  return getOssUrl(url);
};


let apiServerIp = '127.0.0.1';
// 获取 ip
export const initServerIp = async () => {
  const cacheApiServerIp = await ElectronUtil.getConfig('apiServerIp');
  if (!isEmpty(cacheApiServerIp)) {
    apiServerIp = await ElectronUtil.getConfig('apiServerIp');
  }
};
export const serverIp = () => {
  return apiServerIp;
}

export const judgeFileUrl = (url: string): string => {
  if (!url) {
    return './images/default-dish.jpg';
  }

  if (url.includes('http') || url.startsWith(BaseImageUrl)) {
    return url;
  }

  // return apiServerIp + '/api/pictures/' + url;
  return `http://${apiServerIp}:9180/api/pictures/${url}`
};
