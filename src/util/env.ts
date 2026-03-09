// 环境判断工具
import { store } from '@/store';
import { formatJson } from '@/util/common';

/**
 * 是否森林海版本
 */
export const isSenhai = () => {
  return store.getState()?.useStoreStore?.gdsenhai === true;
};
