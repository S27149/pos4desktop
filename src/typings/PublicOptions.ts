/** 公共的列表参数 **/
export declare type PublicOptions = {
  key: any;
  // 标题
  label: string;
  // 参数
  value?: string;
  // 子项
  children?: PublicOptions[];
  // 自定义字段
  [key: string]: any;
};
