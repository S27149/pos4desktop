import { IScDishListUnit } from '@/typings/IScDishListUnit';

/**
 * 菜品大小类接口
 */
export declare type IScDishType = {
  /**
   * 是否禁用
   */
  disable: boolean;

  /**
   * 唯一标识符
   */
  id: string;

  /**
   * 关键字
   */
  key: string;

  /**
   * 长标识符
   */
  lid: string;

  /**
   * 中间标识符
   */
  mid: string;

  /**
   * 名称
   */
  name: string;

  /**
   * 是否不继承公共属性
   */
  notInheritCommon: boolean;

  /**
   * 是否不继承父类属性
   */
  notInheritSupperclass: boolean;

  /**
   * 是否不是多选
   */
  notMultipleChoice: boolean;

  /**
   * 是否不显示练习
   */
  notShowPractice: boolean;

  /**
   * 排序索引
   */
  orderIdx: number;

  /**
   * 系统标识符
   */
  sid: string;

  /**
   * 状态
   */
  status: number;

  /**
   * 是否是父类，null为父类
   */
  superiorCode: string | null;

  /** 多单位列表 */
  dishUnits: IScDishListUnit[];
};
