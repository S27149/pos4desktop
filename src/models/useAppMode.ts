import { CSSProperties, useCallback, useEffect, useState } from 'react';
import { useLocalStorageState } from 'ahooks';
import { ElectronUtil } from '@/util/electronUtil';

/**
 * 'DEFAULT' - saas模式
 * 'KDS' - kds模式
 * 'FAST-FOOD' - 快餐模式
 * CUSTOMER - 顾客模式
 */
export type AppMode = 'KDS' | 'FAST-FOOD' | 'DEFAULT' | 'CUSTOMER' | 'MIKE-TEA';
// 颜色
export const AppModeStyleMap: Record<AppMode, CSSProperties> = {
  KDS: {
    background: '#26315B',
  },
  'FAST-FOOD': {
    background: 'transparent',
  },
  DEFAULT: {
    background: 'transparent',
  },
  CUSTOMER: {
    background: 'transparent',
  },
  'MIKE-TEA': {
    background: 'transparent',
  },
};

export type Department = {
  type: AppMode;
  name: string;
  lid: string;
  mid: string;
};

export default () => {
  const [mode, setModeState] = useState<AppMode>('DEFAULT'); // 先用默认值

  useEffect(() => {
    (async () => {
      const cacheMode = await ElectronUtil.getConfig('mode');
      if (cacheMode) {
        setModeState(cacheMode as AppMode);
      }
    })();
  }, []);

  const setMode = useCallback(
    async (value: AppMode) => {
      setModeState(value);
      ElectronUtil.setConfig('mode', value);
    },
    [mode],
  );

  return {
    mode,
    setMode,
  };
};
