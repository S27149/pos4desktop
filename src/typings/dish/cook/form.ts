// 表单提交的类型
import { ListCookAllCookItem } from '@/typings/dish/cook/response';
import { IPtDishMap } from '@yd/api-pos4plugin/typings';

export declare type ToOrderSubmitForm = {
  /** 唯一标识符 */
  lid: string;
  /** 备注 */
  remark?: string;
  /** 酒席模式点单 */
  banquet: boolean;
  /** 菜品列表 */
  foods: ToOrderFoodItem[];
};

// 菜品项
export declare type ToOrderFoodItem = {
  /** 商品lid，必填 */
  foodNo: string;
  /** 商品名称，修改菜品时必填 */
  foodName: string;
  /** 商品价格，修改价格时必填 */
  foodProPrice?: string;
  /** 商品单位，必填 */
  foodUnit: string;
  /** 下单数量，必填 */
  foodNumber: string;
  /** 是否赠送 */
  send: boolean;
  /** 赠送原因，非必填 */
  sendFor?: string;
  /** 是否修改价格 */
  modPrice?: boolean;
  /** 是否修改菜品 */
  modName?: boolean;
  /** 菜品备注 */
  remark?: string;
  /** 套餐子菜列表 */
  subFoods: (ToOrderSubFoodItem & Partial<IPtDishMap> & Partial<ToOrderFoodItem>)[];
  /** 配菜列表 */
  sideFoods: (ToOrderFoodItem & Partial<{ cusLid?: string }>)[];
  /** 食法 */
  cooks?: ToOrderCookOption[];
};

// 菜品套餐子菜列表
export declare type ToOrderSubFoodItem = {
  /** 商品lid，必填 */
  foodNo: string;
  /** 商品名称，修改菜品时必填 */
  foodName: string;
  /** 商品价格，修改价格时必填 */
  foodProPrice?: string;
  /** 商品单位，必填 */
  foodUnit: string;
  /** 下单数量，必填 */
  foodNumber: string;
};

// 该菜品配菜列表
export declare type ToOrderSideFoodItem = {
  /** 商品lid，必填 */
  foodNo: string;
  /** 商品名称，修改菜品时必填 */
  foodName: string;
  /** 商品价格，修改价格时必填 */
  foodProPrice?: string;
  /** 商品单位，必填 */
  foodUnit: string;
  /** 下单数量，必填 */
  foodNumber: string;
};

// 食法
export declare type ToOrderCookOption = {
  /** 做法名 */
  name: string;
  /** 做法列表：这是包含了 【提交表单的tastes类型+接口返回的tastes类型】 */
  tastes: (ToOrderCookTaste & ListCookAllCookItem)[];
  /** 商品部位 */
  areas: ToOrderCookArea[];
  /** 商品口味 */
  flavors: ToOrderCookFlavor[];
  /** 商品要求 */
  requires: ToOrderCookRequirement[];
};

// 食法 - 做法
export declare type ToOrderCookTaste = {
  /** 做法名称，手写做法时必填 */
  name: string;
  /** 做法lid，非手写做法必填 */
  tasteLid: string;
  /** 做法价格，手写做法时必填 */
  price: string;
  /** 是否手写做法 */
  handwriting?: boolean;
  /** 做法数量，非必填，若打钩时需填写 */
  number?: string;
  jiage?: string;
};

// 食法 - 部位
export declare type ToOrderCookArea = {
  /** 商品部位名称 */
  name?: string;
  /** 部位lid，必填 */
  areaLid: string;
  jiage?: string;
  price?: string;
};

// 食法 - 口味
export declare type ToOrderCookFlavor = {
  /** 商品口味名称 */
  name?: string;
  /** 口味lid，必填 */
  flavorLid: string;
  jiage?: string;
  price?: string;
};

// 食法 - 要求
export declare type ToOrderCookRequirement = {
  /** 商品要求名称 */
  name?: string;
  /** 要求lid，必填 */
  requireLid: string;
  jiage?: string;
  price?: string;
};
