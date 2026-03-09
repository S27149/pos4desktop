/**
 * 手写板组件类型定义
 */

// 手写板组件 Props
export interface HandwritingModalProps {
  /** 是否显示弹窗 */
  open: boolean;
  /** 关闭弹窗回调 */
  onCancel: () => void;
  /** 确认回调，返回输入的文字 */
  onConfirm: (text: string) => void;
  /** 初始值 */
  defaultValue?: string;
  /** 弹窗标题 */
  title?: string;
  /** 输入框占位符 */
  placeholder?: string;
  /** 最大输入长度 */
  maxLength?: number;
  /** 弹窗宽度 */
  width?: string | number;
  /** 画布高度 */
  canvasHeight?: number;
  /** 候选字数量 */
  candidateCount?: number;
  /** z-index */
  zIndex?: number;
}