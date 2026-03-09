import { usePermissionModal } from '@/hooks/permission/usePermissionModal';
import { message } from 'antd';
import { formatJson } from '@yd/api-common/utils';
import { useConfirmModal, UseConfirmProps } from '@/hooks/confirm';
import { isNumber } from 'lodash';
import { waitTime } from '../../../../components/taro/src/utils/common';
import { isObject } from 'lodash-es';

type FormLoadingHandlers = {
  showLoading?: (
    text?: string | null,
    fullScreenParam?: boolean,
    themeParam?: 'dark' | 'light',
    containerRef?: HTMLElement | null,
  ) => void;
  hideLoading?: () => void;
  updateLoading?: (text: string | null) => void;
};

/**
 * 判断当前的 key 显示还是隐藏
 * @param key
 * @param roleKes - 哪些角色需要放开
 */
export const checkPermissionKes = (key?: string, roleKes: string[] = []) => {
  if (!key) return true;

  // 统一 roleKes 数组内的格式：把 - 换成 _
  const normalizedRoleKes = roleKes.map((v) => v.replace(/-/g, '_'));

  // 本地角色权限，统一成 _
  const rolesOfUser = formatJson(localStorage.getItem('roleKes'), [])?.map((v: string) =>
    v.replace(/-/g, '_'),
  );

  if (rolesOfUser?.includes('admin')) {
    return true;
  }

  if (normalizedRoleKes.length > 0) {
    return !!rolesOfUser?.some((role: string) => normalizedRoleKes.includes(role));
  }

  const permissionKesOfUser: string[] = formatJson(localStorage.getItem('permissionKes'), [])?.map(
    (v: string) => v.replace(/-/g, '_'),
  );

  return permissionKesOfUser.includes(key);
};

/**
 * 带接口无权限处理 + 授权重试的统一操作方法（含 try-catch + 成功返回 token + onComplete）
 *
 * @template T - 接口返回值类型，需符合 API.PublicResultData<T> 结构
 *
 * @param options - 配置项
 * @param options.label 操作名称，用于操作成功/失败/授权提示
 * @param options.requestFn 实际执行的异步请求方法，支持传入授权 token，返回 Promise<T>
 * @param options.onSuccess 请求成功后的回调，返回接口结果和授权 token（若存在）
 * @param options.onFail 请求失败时的回调（非权限原因或异常）
 * @param options.onComplete 请求无论成功/失败/异常/授权取消，最终都会执行的回调
 *
 * @example
 * await checkPermission({
 *   label: '退菜',
 *   requestFn: (token) => apiCall(params, token),
 *   onSuccess: ({ res, token }) => console.log(res, token),
 *   onFail: (msg) => console.log(msg),
 *   onComplete: () => console.log('结束')
 * });
 */


export const checkPermission = async <T extends API.PublicResultData<any>>(options: {
  label: string;
  requestFn: (token?: { tokenName?: string; tokenValue?: string }) => Promise<T>;
  onSuccess?: (result: { res: T; token?: { tokenName?: string; tokenValue?: string } }) => void;
  onFail?: (errorMessage?: string) => void;
  onComplete?: () => void;
  onLoadingStart?: (text: string) => void;
  onLoadingEnd?: () => void;
  showMessage?: boolean;
  waitTime?: number;
  confirmModalOptions?: Omit<UseConfirmProps, 'onOk' & 'onCancel'>;
  loading?: boolean | FormLoadingHandlers;
}) => {
  const { showModal } = usePermissionModal();
  const confirmModal = useConfirmModal();
  const {
    label,
    requestFn,
    onSuccess,
    onFail,
    onComplete,
    onLoadingStart,
    onLoadingEnd,
    showMessage = true,
    confirmModalOptions,
  } = options;

  if (isObject(confirmModalOptions)) {
    await confirmModal({
      ...confirmModalOptions,
      onOk: async () => {
        await doRequest();
      }
    });
  } else {
    await doRequest();
  }


  async function doRequest(token?: { tokenName?: string; tokenValue?: string }) {
    try {
      onLoadingStart?.(`${label}中`);

      if (isNumber(options?.waitTime)) {
        await waitTime(options?.waitTime)
      }

      const res = await requestFn(token);

      const isPermissionError =
        res.errorMessage?.includes('无此权限') || res.errorMessage?.includes('无权限');

      if (res?.success === true) {
        if (showMessage) {
          message.success(`【${label}】成功`);
        }
        const result = { res, token };
        onSuccess?.(result);
        onLoadingEnd?.();
        onComplete?.();
      } else if (isPermissionError) {
        onLoadingEnd?.(); // 关闭 loading，准备授权弹窗

        const { success, tokenName, tokenValue } = await showModal(`【${label}】`);
        if (success) {
          await doRequest({ tokenName, tokenValue });
        } else {
          onComplete?.();
        }
      } else {

        message.error(`【${label}】失败：${res.errorMessage || ''}`);
        onFail?.(res.errorMessage);
        onLoadingEnd?.();
        onComplete?.();
      }
    } catch (error: any) {
      message.error(`【${label}】失败：${error?.message || '接口异常'}`);
      // await confirmModal({
      //   title: `【${label}】失败`,
      //   content: error?.message || '接口异常',
      // });
      onFail?.(error?.message);
    } finally {
      onLoadingEnd?.();
      onComplete?.();
    }
  }
};
