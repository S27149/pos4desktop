import type { Settings as LayoutSettings } from '@ant-design/pro-components';
import { px2remTransformer, StyleProvider } from '@ant-design/cssinjs';
import defaultSettings from '../config/defaultSettings';
import { errorConfig } from './requestErrorConfig';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { persistor, store } from './store';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider } from 'react-redux';

import {
  getHandwritingRecognizer,
  registerHandwritingRecognizer,
} from '@/components/HandwritingModal/utlis';
import { ZhkRecognizer } from '@zh-keyboard/recognizer';
import { registerPinyinEngine } from '@zh-keyboard/core';
import { RimePinyinEngine } from '@zh-keyboard/pinyin';
import '@tensorflow/tfjs-backend-webgl';
import { RunTimeLayoutConfig } from '@@/plugin-layout/types';

// 注册手写版
if (!getHandwritingRecognizer()) {
  registerHandwritingRecognizer(
    new ZhkRecognizer({
      modelPath: '/models/handwrite/model.json',
      dictPath: '/models/handwrite/dict.txt',
      backend: 'webgl',
    }),
  );
}

// 注册拼音输入法引擎
console.log('🔧 开始注册拼音引擎...');
const pinyinEngine = new RimePinyinEngine({
  wasmDir: '/data',
});
registerPinyinEngine(pinyinEngine);
console.log('✅ 拼音引擎注册完成', pinyinEngine);

// 异步初始化拼音引擎
pinyinEngine
  .initialize()
  .then(() => {
    console.log('✅ 拼音引擎初始化完成');
  })
  .catch((error) => {
    console.error('❌ 拼音引擎初始化失败:', error);
  });

/**
 * @see  https://umijs.org/zh-CN/plugins/plugin-initial-state
 * */
export async function getInitialState(): Promise<{
  settings?: Partial<LayoutSettings>;
}> {
  return {
    settings: defaultSettings as Partial<LayoutSettings>,
  };
}

export function rootContainer(container: React.ReactElement, args: any) {
  const px2rem = px2remTransformer({
    rootValue: 16, // 32px = 1rem; @default 16
  });

  return (
    <StyleProvider transformers={[px2rem]}>
      <Provider store={store}>
        <PersistGate persistor={persistor}>{container}</PersistGate>
      </Provider>
    </StyleProvider>
  );
}

/**
 * @name request 配置，可以配置错误处理
 * 它基于 axios 和 ahooks 的 useRequest 提供了一套统一的网络请求和错误处理方案。
 * @doc https://umijs.org/docs/max/request#配置
 */
export const request = {
  ...errorConfig,
};
