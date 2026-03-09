import {IDwdBillFood, IDwdFoodBase} from "./IDwdFood";
import { FoodStatusEnum } from '@yd/api-pos4plugin/enums';

/** 送单的配菜列表 */
export interface IDwdSideFood extends IDwdFoodBase {
    // 唯一标识符
    lid?: string
}

/** 送单后的子菜列表 */
export interface IDwdSideFoodBill extends IDwdBillFood {
    // 唯一标识符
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
    /** 代表是子菜 */
    chlid?: boolean
}
