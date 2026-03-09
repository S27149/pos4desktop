import { IScDishListUnit } from '@/typings/IScDishListUnit';

/**
 * 菜品
 */
export declare type IScDish = {
  /** 是否禁用 */
  disable: boolean;

  /** 菜品唯一标识符 */
  id: string;

  /** 菜品长标识符 */
  lid: string;

  dishTypeCode: string;

  /** 是否不显示做法（练习） */
  notShowPractice: boolean;

  /** 上级分类编码，可能为 null */
  superiorCode?: string;

  /** 菜品中间标识符 */
  mid: string;

  /** 系统标识符 */
  sid: string;

  /** 是否不继承父类属性 */
  notInheritSupperclass: boolean;

  /** 菜品名称 */
  name: string;

  /** 是否不继承公共属性 */
  notInheritCommon: boolean;

  /** 是否为非多选菜品 */
  notMultipleChoice: boolean;

  /** 排序索引 */
  orderIdx: number;

  /** 菜品状态 */
  status: number;

  /** 菜品价格 */
  price?: string;

  /** 是否允许修改价格 */
  modPrice?: boolean;

  /** 菜品单位 */
  unit?: string;

  /** 菜品多单位列表 */
  dishUnits: IScDishListUnit[];
};
