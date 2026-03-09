import { isElectron } from '@yd/api-pos4plugin/services/electron';
import { AppMode } from '@/models/useAppMode';

/**
 * 页面类型
 * ORDER - 点单页面
 * BILL - 账单页面
 */
export type PageType = 'ORDER' | 'BILL';

export type SecondaryScreenPayload = {
  mode: AppMode;
  pageType?: PageType;
  billDetail: any;
  selectedOrderSub?: any;
};

type Unsubscribe = () => void;

class SecondaryScreenHelper {
  private latestPayload: SecondaryScreenPayload | null = null;

  open(hashPath: string = 'http://127.0.0.1:9180/second-screen') {
    if (!isElectron() || !window.api?.openSecondScreen) {
      return Promise.resolve(false);
    }
    return window.api.openSecondScreen(hashPath);
  }

  close() {
    if (!isElectron() || !window.api?.closeSecondScreen) {
      return Promise.resolve(false);
    }
    return window.api.closeSecondScreen();
  }

  /**
   * 将主屏的数据推送到副屏
   */
  send(payload: SecondaryScreenPayload) {
    this.latestPayload = payload;

    if (!isElectron() || !window.api?.pushSecondScreen) {
      return;
    }

    window.api.pushSecondScreen(payload);
  }

  /**
   * 副屏侧监听最新数据
   */
  onMessage(callback: (payload: SecondaryScreenPayload) => void): Unsubscribe {
    if (!isElectron() || !window.api?.onSecondScreenMessage) {
      return () => {};
    }

    return window.api.onSecondScreenMessage((payload) => {
      this.latestPayload = payload;
      callback(payload);
    });
  }

  /**
   * 副屏页面加载完成后主动通知主屏推送一次
   */
  notifyReady() {
    if (!isElectron() || !window.api?.notifySecondScreenReady) {
      return;
    }
    window.api.notifySecondScreenReady();
  }

  getLatestPayload() {
    return this.latestPayload;
  }
}

export const SecondaryScreen = new SecondaryScreenHelper();
