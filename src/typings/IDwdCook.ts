import {IDwdTaste} from "./IDwdTaste";
import {IDwdFlavor} from "./IDwdFlavor";
import {IDwdRequire} from "./IDwdRequire";
import { IDwdArea } from './IDwdArea';

/** 送单的食法 */
export declare type IDwdCook = {
    /** 食法名称 */
    name: string;
    /** 做法列表 */
    tastes: IDwdTaste[];
    /** 部位列表 */
    areas: IDwdArea[];
    /** 口味列表 */
    flavors: IDwdFlavor[];
    /** 要求列表 */
    requires: IDwdRequire[];
};

/** 送单后的食法（组装后） */
export interface IDwdCookBillExt {
    /** 做法列表 */
    tastes: (IDwdBillTaste & Omit<IDwdTaste, 'price'>)[];
    /** 部位列表 */
    areas: (IDwdBillArea & IDwdArea)[];
    /** 口味列表 */
    flavors: (IDwdBillFlavor & IDwdFlavor)[];
    /** 要求列表 */
    requires: (IDwdBillRequire & IDwdRequire)[];
}

/** 送单后的食法（组装后） */
export interface IDwdCookBill extends IDwdBillCook {
    /** 做法列表 */
    tastes: IDwdBillTaste[];
    /** 部位列表 */
    areas: IDwdBillArea[];
    /** 口味列表 */
    flavors: IDwdBillFlavor[];
    /** 要求列表 */
    requires: IDwdBillRequire[];
}

/** 送单后的食法（原始） */
export declare type IDwdBillCook = {
    /** 做法价格 */
    amount: number
    /** 打折的价格 */
    discountAmount: number
    /** 账单id */
    dwdBillId: string
    /** 账单Lid */
    dwdBillLid: string
    /** 对应的菜品 lid */
    dwdFoodLid: string
    /** 做法 lid */
    lid: string
    /** 商户  */
    mid: string
    /** 做法名称  */
    name: string
    /** 什么时候下单  */
    reportDate: string
    /** 服务费  */
    serviceChargeAmount: number
    /** 门店  */
    sid: string
    /** 口味金额 */
    tasteAmount: number
}

/** 送单后的做法 */
export declare type IDwdBillTaste = {
    /** 总金额 */
    amount: number;
    /** 是否可以折扣 */
    canDiscount: boolean;
    /** 是否可以服务费 */
    canServiceCharge: boolean;
    /** 折扣金额 */
    discountAmount: number;
    /**  做法的 lid */
    dwdCookLid: string;
    /** 菜品编号 */
    foodNo: string;
    /** 是否手写 */
    handwriting: boolean;
    /**  标识符 lid */
    lid: string;
    /**  商户 */
    mid: string;
    /** 菜品名称 */
    name: string;
    /** 数量 */
    number: number;
    /** 单价 */
    price: number;
    /** 报告日期 */
    reportDate: string;
    /** 是否必选 */
    required: boolean;
    /** SaaS订单键 */
    saasOrderKey: string;
    /** SaaS订单号 */
    saasOrderNo: string;
    /** 服务费金额 */
    serviceChargeAmount: number;
    /** 门店ID */
    sid: string;
    /** 口味金额 */
    tasteAmount: number;
    /** 口味ID */
    tasteLid: string;
    /** 单位 */
    unit: string;
};

/** 送单后的要求 */
export declare type IDwdBillRequire = {
    /** 账单ID */
    dwdBillId: string;
    /** 账单行项目ID */
    dwdBillLid: string;
    /** 做法 Lid */
    dwdCookLid: string;
    /** 食品Lid */
    dwdFoodLid: string;
    /** 行项目ID */
    lid: string;
    /** 菜单ID */
    mid: string;
    /** 要求名称 */
    name: string;
    /** 报告日期 */
    reportDate: string;
    /** 要求ID */
    requireLid: string;
    /** 门店ID */
    sid: string;
};

/** 送单后的口味 */
export declare type IDwdBillFlavor = {
    /** 账单ID */
    dwdBillId: string;
    /** 账单行项目ID */
    dwdBillLid: string;
    /** 做法 lid */
    dwdCookLid: string;
    /**  菜品的 lid */
    dwdFoodLid: string;
    /** 口味ID */
    flavorLid: string;
    /** 行项目ID */
    lid: string;
    /** 商户 */
    mid: string;
    /** 口味名称 */
    name: string;
    /**  下单日期 */
    reportDate: string;
    /** 门店ID */
    sid: string;
};

/** 送单后的部位 */
export declare type IDwdBillArea = {
    /** 账单ID */
    dwdBillId: string;
    /** 账单行项目ID */
    dwdBillLid: string;
    /** 做法 lid */
    dwdCookLid: string;
    /**  菜品的 lid */
    dwdFoodLid: string;
    /** 口味ID */
    areaLid: string;
    /** 行项目ID */
    lid: string;
    /** 商户 */
    mid: string;
    /** 口味名称 */
    name: string;
    /**  下单日期 */
    reportDate: string;
    /** 门店ID */
    sid: string;
};
