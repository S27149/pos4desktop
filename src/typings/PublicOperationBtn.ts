import { CSSProperties } from 'react';
import { IconOptions } from '@/components/Svg/typings';

interface styles {
  // 默认状态
  default?: CSSProperties;
  // 激活状态
  active?: CSSProperties;
  // 禁用样式
  disabled?: CSSProperties;
}

/** 公共按钮 **/
export declare type PublicOperationBtn = {
  // id
  id?: string;
  // 快捷键
  keyCode?: string | string[];
  // 快捷键 显示
  keyCodeLabel?: string;
  // 值
  value?: any;
  // 索引
  key?: string;
  // 后台设置的那种权限的key，例：dwd:food:ops:modify:price
  permissionKey?: string;
  // 标题
  label: any;
  // 显隐
  show?: boolean;
  // 模式
  mode?: string;
  // 样式
  styles?: styles;
  // 方法
  function?: () => void;
  // 是否禁用
  disabled?: boolean;
  // 按钮是否能改变
  change?: boolean;
  // 禁用提示
  disabledTips?: string;
  // 图标
  icon?: IconOptions;
  // 组件
  component?: any;
  // 传入的参数
  props?: { options?: PublicOperationBtn[] };
  // 是否需要权限
  needPermission?: boolean;
  // 子项
  children?: PublicOperationBtn[];
  // 数量
  count?: string;
};
