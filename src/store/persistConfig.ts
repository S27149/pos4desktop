import storage from 'redux-persist/lib/storage';

// 持久化配置

// 门店信息
export const storePersistConfig = {
  key: 'store',
  storage,
  keyPrefix: '', // 去掉 persist: 前缀
};
// 用户信息
export const userPersistConfig = {
  key: 'user',
  storage,
  keyPrefix: '', // 去掉 persist: 前缀
};

// 账单
export const billPersistConfig = {
  key: 'bill',
  storage,

  keyPrefix: '', // 去掉 persist: 前缀
};

// 主题色
export const themePersistConfig = {
  key: 'theme',
  storage,
  keyPrefix: '', // 去掉 persist: 前缀
};

// kds
export const kdsPersistConfig = {
  key: 'KDSAppMode',
  storage,
  keyPrefix: '', // 去掉 persist: 前缀
};
