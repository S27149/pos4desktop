import { SoldTypeEnum } from '@yd/api-pos4plugin/typings/SoldTypeEnum';
import { RestrictModeEnum } from '@yd/api-pos4plugin/typings';

// 接口返回的沽清数据
export declare type IPtDishSoldOut = {
    /** 物理编号 */
    pid: string;
    /** 商户号 */
    mid: string;
    /** 门店号 */
    sid: string;
    /** 逻辑编号 */
    lid: string;
    /** 营业日期 */
    reportDate: string;
    /** 菜品lid */
    foodLid: string;
    /** 菜品单位 */
    foodUnit: string;
    /** 菜品 */
    foodName: string;
    /** 沽清类型 */
    soldType: SoldTypeEnum;
    /** 销售数量 */
    totalVolume: string;
    /** 已售数量 */
    soldVolume: string;
    /** 剩余数量 */
    surplusVolume: string;
    /** 餐段lid */
    mealLid: string;
    /** 限售模式 */
    restrictMode: RestrictModeEnum;
    /** 沽清后是否询问点餐 */
    ask: boolean;
    /** 乐观锁 */
    revision: string;
    /** 创建人 */
    createdBy: string;
    /** 创建时间 */
    createdTime: string;
    /** 更新人 */
    updatedBy: string;
    /** 更新时间 */
    updatedTime: string;
    /** 是否删除 */
    deleted: string;
    // 餐段数据
    meals?:
        | {
        mealLid: string; //餐段lid
        totalVolume: string; //限售数量
        surplusVolume: string; //剩余数量
    }[]
        | string;
};
