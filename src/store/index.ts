import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import useStoreStore from '@/store/useStoreStore';
import useUserStore from '@/store/useUserStore';
import useBillStore from '@/store/useBillStore';
import useThemeStore from '@/store/useThemeStore';
import {
  storePersistConfig,
  userPersistConfig,
  billPersistConfig,
  themePersistConfig,
  kdsPersistConfig,
} from './persistConfig';
import useKDSAppStore from '@/store/useKDSAppStore';

// 单独持久化 reducers
const persistedStoreReducer = persistReducer(storePersistConfig, useStoreStore);
const persistedUserReducer = persistReducer(userPersistConfig, useUserStore);
const persistedBillReducer = persistReducer(billPersistConfig, useBillStore);
const persistedThemeReducer = persistReducer(themePersistConfig, useThemeStore);
const persistedKdsReducer = persistReducer(kdsPersistConfig, useKDSAppStore);

// 合并 reducers
const rootReducer = combineReducers({
  useStoreStore: persistedStoreReducer,
  useUserStore: persistedUserReducer,
  useBillStore: persistedBillReducer,
  useThemeStore: persistedThemeReducer,
  useKDSAppStore: persistedKdsReducer,
});

// 配置 Store
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

// 创建持久化存储
export const persistor = persistStore(store);

// 类型声明
export type RootState = ReturnType<typeof rootReducer>;
