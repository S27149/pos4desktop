import { PublicOperationBtn } from '@/typings/PublicOperationBtn';
import { isArray, isObject, isString } from 'lodash-es';

type ParamsObject = {
  keyCode: string | string[];
  list: PublicOperationBtn[];
  onClickTargetBefore?: (targetItem: PublicOperationBtn) => void;
  onClickTargetAfter?: (targetItem: PublicOperationBtn) => void;
};

/**
 * 处理按键事件，根据传入的 keyCode 在按钮列表中找到对应项，并执行对应操作。
 *
 * 功能：
 * - 通过 keyCode 在按钮列表中查找对应按钮项。
 * - 若该按钮项存在 function 方法，且页面上没有 Ant Design 弹窗遮罩（.ant-modal-mask）时：
 *    - 先执行 onClickTargetBefore 回调（若存在）。
 *    - 执行按钮项的 function 方法。
 *    - 再执行 onClickTargetAfter 回调（若存在）。
 *
 * @param keyCodeOrParams - 当前按下的键盘编码字符串或字符串数组，或包含所有参数的对象。
 * @param list - 按钮列表，包含 keyCode 和对应功能的按钮配置（仅在位置参数调用时传入）。
 * @param onClickTargetBefore - 可选的回调函数，function 执行前调用，参数为匹配到的按钮项（仅在位置参数调用时传入）。
 * @param onClickTargetAfter - 可选的回调函数，function 执行后调用，参数为匹配到的按钮项（仅在位置参数调用时传入）。
 */
export const handlePressKeyCode = (
  keyCodeOrParams: string | string[] | ParamsObject,
  list?: PublicOperationBtn[],
  onClickTargetBefore?: (targetItem: PublicOperationBtn) => void,
  onClickTargetAfter?: (targetItem: PublicOperationBtn) => void,
) => {
  let keyCode: string | string[];
  let realList: PublicOperationBtn[];
  let beforeFn: ((targetItem: PublicOperationBtn) => void) | undefined;
  let afterFn: ((targetItem: PublicOperationBtn) => void) | undefined;

  if (isObject(keyCodeOrParams) && !(isArray(keyCodeOrParams) || isString(keyCodeOrParams))) {
    keyCode = keyCodeOrParams.keyCode;
    realList = keyCodeOrParams.list;
    beforeFn = keyCodeOrParams.onClickTargetBefore;
    afterFn = keyCodeOrParams.onClickTargetAfter;
  } else {
    keyCode = keyCodeOrParams as string | string[];
    realList = list || [];
    beforeFn = onClickTargetBefore;
    afterFn = onClickTargetAfter;
  }

  const targetItem = realList.find(
    (item) =>
      (isArray(item.keyCode) && item.keyCode.includes(keyCode as string)) ||
      item.keyCode === keyCode,
  );

  if (targetItem?.function) {
    const hasModal = document.querySelector('.ant-modal-mask');

    const activeEl = document.activeElement;
    const isInputFocused =
      activeEl &&
      (activeEl.tagName === 'INPUT' ||
        activeEl.tagName === 'TEXTAREA' ||
        activeEl.tagName === 'SELECT' ||
        activeEl.getAttribute('contenteditable') === 'true');

    if (!hasModal && !isInputFocused) {
      beforeFn?.(targetItem);
      targetItem.function();
      afterFn?.(targetItem);
    }
  }
};
