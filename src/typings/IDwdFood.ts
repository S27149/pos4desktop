import {IDwdSubFood, IDwdSubFoodBill} from "./IDwdSubFood";
import {IDwdCook} from "./IDwdCook";
import {IDwdSideFood, IDwdSideFoodBill} from "./IDwdSideFood";
import { IPtDish, IPtDishExt } from '@/typings/IPtDish';
import { FoodStatusEnum, RefundStateEnum } from '@yd/api-pos4plugin/enums';

// 一些菜品的的基本数据
export interface IDwdFoodBase {
    /** 商品 lid，必填 */
    foodNo: string;
    /** 商品名称，修改菜品时必填 */
    foodName: string;
    /** 商品价格，修改价格时必填，可以为 null */
    foodProPrice?: string;
    /** 商品价格，可以为 null */
    price: string
    /** 商品单位，必填 */
    foodUnit: string;
    /** 下单数量，必填 */
    foodNumber: string;
    /** 是否赠送 */
    send?: boolean;
    /** 赠送原因，非必填 */
    sendFor?: string;
    /** 是否修改价格 */
    modPrice?: boolean;
    /** 是否修改菜品 */
    modName?: boolean;
    /** 代表是子菜 */
    chlid?: boolean
    /** 菜品备注 */
    remark?: string;
    /** 食法列表，无食法时填空数组 */
    cooks?: IDwdCook[];
    /** 套餐子菜列表 */
    subFoods?: IDwdSubFood[];
    /** 配菜列表 */
    sideFoods?: IDwdSideFood[];
    /** 是否配菜 */
    side: boolean
}

// 子菜的扩展
export interface IDwdChildFoodExt extends IDwdFoodBase {
    // 子菜的 lid
    lid: string
    /** 临时的 父id，用于子菜检索父类 */
    fatherCusLid?: string
}

/**
 * 扩展的基础数据类型
 * 包括 临时的类型
 */
export interface IDwdFoodExt extends IDwdFood {
    /** 临时的 id，用于区分每一个 items */
    cusLid: string;

    /** 菜品的原始数据 */
    dishVo: IPtDishExt
}

/** 送单的菜品 */
export interface IDwdFood extends IDwdFoodBase {
}

/** 送单后账单的菜品 */
export interface IDwdBillFood extends IPtDish, Omit<IDwdFoodExt, 'fatherCusLid' & 'cusLid'>, IDwdBillFoodExt, Omit<IDwdFood, 'cusLid'> {
    // 菜品 lid
    lid: string
    /** 菜品状态 */
    foodStatus: FoodStatusEnum;
    /** 菜品为套餐子项时，指向其所属套餐的父级菜品 lid */
    packLid?: string
    /** 下单时间 */
    orderingTime?: string
    /** 下单人 */
    orderBy?: string
    /** 下单数量 */
    paidNumber: string
    /** 合计 */
    paidAmount: string
    /** 折扣率  范围为：0~1 */
    discountRate?: string
    /** 套餐子菜列表 */
    subFoods: IDwdSubFoodBill[];
    /** 套餐配菜列表 */
    sideFoods: IDwdSideFoodBill[];
    /** 是否特价 */
    spec: boolean;
    /** 菜品价格 */
    foodAmount?: string
    /** 菜品原始价格 */
    foodOrgPrice?: string
    /** 退款状态 */
    refundState?: RefundStateEnum
    /** 金额 */
    refundAmount?: string
    /** 退菜数量 */
    refundNumber?: string
    /** 退菜原因 */
    refundFor?: string
    /** 菜品做法 */
    foodPractice?: string
}

/**
 * 扩展的基础数据类型
 * 包括 临时的类型
 */
export declare type IDwdBillFoodExt = {
    /** 是否【套餐】 */
    isTC?: boolean
};


/** 送单后账单的菜品 */
export interface IDwdFoodSnack extends Omit<IDwdFoodExt, 'cusLid'> {
    /** 唯一标识符 */
    lid: string
    /** 是否存在做法 */
    isExistCooks?: boolean
    /** 菜品状态 */
    foodStatus: FoodStatusEnum;
    /** 菜品为套餐子项时，指向其所属套餐的父级菜品 lid */
    packLid?: string
    /** 下单时间 */
    orderingTime?: string
    /** 下单人 */
    orderBy?: string
    /** 下单数量 */
    paidNumber: string
    /** 合计 */
    paidAmount: string
    /** 折扣率  范围为：0~1 */
    discountRate?: string
    /** 套餐子菜列表 */
    subFoods: IDwdSubFoodBill[];
}





