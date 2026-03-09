import {IPtDishExt} from "./IPtDish";
import { DishMapTypeEnum, MainDishMapTypeEnum } from '@yd/api-pos4plugin/enums';

export interface IPtDishMap extends IPtDishExt {
    pid: string;
    mid: string;
    sid: string;
    id: string;
    /** lmn内部编号 */
    lid: string;
    /** 组合商品信息名称 */
    name: string;
    /** 记录状态 */
    status: number;
    /** 主商品名称 */
    mainDish: string;
    /** 主商品id */
    mainDishCode: string;
    /** 子商品名称 */
    subDish: string;
    /** 子商品id */
    subDishCode: string;
    /** 子商品数量 */
    subDishNumber: number;
    /** 子商品比例 */
    subDishScate: number;
    /** 单位 */
    unit: string;
    /** 子商品单位id */
    unitCode: string;
    /** 最小数量 */
    amount: number;
    /** 最大数量 */
    maxAmount: number;
    /** 附加价格 */
    price: string;
    /** 附加价格 */
    foodNumber?: string
    /** 组合子商品的类型 */
    mapType: DishMapTypeEnum;
    /** 主商品是套餐还是分组 */
    mainType: MainDishMapTypeEnum;
}

