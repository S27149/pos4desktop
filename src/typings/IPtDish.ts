import { IPtDishUnit } from '@yd/api-pos4plugin/typings';
import { DishPriceSpecialTypeEnum } from '@yd/api-pos4plugin/enums';
import { IPtDishSoldOut } from './IPtDishSoldOut';

/**
 * 基础数据的类型
 */
export declare type IPtDish = {
    /** 标识 */
    pid: string;
    /** 集团id */
    mid: string;
    /** 门店id */
    sid: string;
    /** 菜品编号 */
    id: string;
    /** lmn内部编号 */
    lid: string;
    /** 商品名称 */
    name: string;
    /** 记录状态 */
    status: number;
    /** 不继承小类 */
    notInheritSubclass: boolean;
    /** 不继承大类 */
    notInheritSupperclass: boolean;
    /** 不可多选 */
    notMultipleChoice: boolean;
    /** 不继承通用做法 */
    notInheritCommon: boolean;
    /** 不自动弹出 */
    notShowPractice: boolean;
    /** 品牌 */
    brand: string;
    /** 品牌编号 */
    brandCode: string;
    /** 厂家品牌 */
    factoryBrand: string;
    /** 厂家品牌编号 */
    factoryBrandCode: string;
    /** 禁用 */
    disable: boolean;
    /** 不同步到店铺 */
    noSyncToStore: boolean;
    /** 商品分类 */
    dishType: string;
    /** 商品分类编号 */
    dishTypeCode: string;
    /** 别名 */
    alias: string;
    /** 快捷码 */
    hotCode: string;
    /** 商品类型 */
    mode: string;
    /** 出品部门 */
    department: string;
    /** 出品部门编号 */
    departmentCode: string;
    /** 在pad显示 */
    showInPad: boolean;
    /** 图片 */
    image: string;
    /** 2d图片 */
    image2d: string;
    /** 3d图片 */
    image3d: string;
    /** 第二张图片 */
    imageSecond: string;
    /** 第三张图片 */
    imageThird: string;
    /** 第四张图片 */
    imageFourth: string;
    /** 第五张图片 */
    imageFifth: string;
    /** 商品视频 */
    dishVideo: string;
    /** 详情页图片 */
    detailImage: string;
    /** 收入科目 */
    income: string;
    /** 收入科目编号 */
    incomeCode: string;
    /** 招牌商品 */
    signboard: boolean;
    /** 新商品 */
    newed: boolean;
    /** 大小类： 最少做法 */
    minPractice: number;
    /** 大小类 最多做法 */
    maxPractice: number;
    /** 菜品：最少做法 */
    minCookNumber: number;
    /** 菜品： 最多做法 */
    maxCookNumber: number;
    /** 数量与人数一致 */
    mustNumWithSamePeople: boolean;
    /** 下单必点 */
    mustOrderFood: boolean;
    /** 限售数量 */
    limitNumber: number;
    /** 推荐商品 */
    recommend: boolean;
    /** 商品数量可以为小数 */
    canBeDecimal: number;
    /** 支持业务 */
    supportMode: string;
    /** 起售数量 */
    minAmountForSale: number;
    /** 打包费 */
    packingFee: number;
    /** 需要确定数量 */
    needConfirmAmount: boolean;
    /** 默认自动加入 */
    autoOrder: boolean;
    /** 可以单独销售 */
    canSaleAlone: boolean;
    /** 税率 */
    taxRate: number;
    /** 销售提点 */
    salesCommission: number;
    /** 下单提醒 */
    orderTips: string;
    /** 图文描述 */
    markdownDesc: string;
    /** 货号 */
    itemNumber: string;
    /** 单位 */
    unit: string;
    /** 辅助单位 */
    auxiliaryUnit: string;
    /** 单位转换 */
    unitConversion: number;
    /** 简称 */
    abbreviation: string;
    /** 是否前台改价 */
    canModifyPrice: boolean;
    /** 是否前台打折 */
    canDiscount: boolean;
    /** 是否前台赠送 */
    canGive: boolean;
    /** 库存 */
    stock: number;
    /** 是否管理库 */
    canManageLib: boolean;
    /** 产地 */
    originPlace: string;
    /** 允许促销 */
    canPromotion: boolean;
    /** 联营扣率 */
    jointFranchiseRate: number;
    /** 有效期 */
    termOfValidity: number;
    /** 计价方式 */
    valuationMethod: string;
    /** 一级预警天数 */
    warningDays: number;
    /** 积分否 */
    canIntegrate: boolean;
    /** 积分值 */
    integral: number;
    /** 毛利率 */
    rateOfMargin: number;
    /** 提成方式 */
    royaltyMethod: string;
    /** 提成计算方法 */
    royaltyCount: number;
    /** 商品状态 */
    dishStatus: string;
    /** 是否日清商品 */
    isNissin: boolean;
    /** 是否鲜榨商品 */
    isFresh: boolean;
    /** 是否管理串号 */
    isManageNumber: boolean;
    /** 进项税 */
    inputTax: number;
    /** 库存上限 */
    inventoryCeiling: number;
    /** 库存下限 */
    inventoryLower: number;
    /** 生产日期 */
    produceDate: string;
    /** 销项税 */
    outputTax: number;
    /** 设置一品多码1 */
    setMoreCode1: string;
    /** 设置一品多码2 */
    setMoreCode2: string;
    /** 设置一品多码3 */
    setMoreCode3: string;
    /** 设置一品多码4 */
    setMoreCode4: string;
    /** 设置一品多码5 */
    setMoreCode5: string;
    /** 发货地址 */
    shippingAddr: string;
    /** 发货地址编号 */
    shippingAddrCode: string;
    /** 保障服务 */
    securityServices: string;
    /** 规格 */
    standard: string;
    /** 售价 */
    price: string;
    /** 作为推荐商品 */
    recommendFood: boolean;
    /** 显示优先级 */
    showorder: number;
    /** 在哪些地方隐藏 */
    hideIn: string[];
    /** 微信堂食中隐藏 */
    hideInDine: boolean;
    /** 可修改菜品名 */
    canModName: boolean;
    /** 微信外卖中隐藏 */
    hideInTakeaway: boolean;
    /** 需要分单 */
    needSplitOrder: boolean;
    /** 线上分类名称 */
    onlineType: string;
    /** 线上分类编号 */
    onlineTypeCode: string;
    /** 微餐厅的排序 */
    orderInMall: number;
    /** 仅展示 */
    onlyShow: boolean;
    /** 按数量出单 */
    byQuantityOrder: boolean;
    /** 时价菜 */
    timePrice: boolean;
    /** 推荐菜品顺序 */
    recommendOrderIdx: number;
    /** 分享提成 */
    shareCommission: number;
    /** 非可售时间 */
    nonSaleableTime: boolean;
    /** 是否有做法 */
    hadCook: boolean;
    /** 能使用赠送余额 */
    enableGiveBalance: boolean;
    /** 辅助编码 */
    assistId: string;
    /** 在自提中隐藏 */
    hideInPickup: boolean;
    /** 禁用/启用 */
    enable: boolean;
    /** 上下架 */
    shelve: boolean;
    /** 条码 */
    barCode: string;
    /** 小图片列表 */
    smallPictures: Array<{ key: string } & Record<string, unknown>> | string;
    /** 大图片列表 */
    bigPictures: string;
    /** 千克比率 */
    kiloRate: number;
    /** 部门提成 */
    deptCommission: number;
    /** 营销提成 */
    marketCommission: number;
    /** 营销提成百分比 */
    marketPercentage: number;
    /** 现抽 */
    drawCommission: number;
    /** 销售提成百分比 */
    salesPercentage: number;
    /** 配菜上限百分比 */
    sideUpRate: number;
    /** 配菜下限百分比 */
    sideDownRate: number;
    /** 赠送计时（分） */
    giftMinute: number;
    /** 参与最低消费 */
    lowest: boolean;
    /** 单位不参与计费 */
    noBilling: boolean;
    /** 参与所有折扣方式 */
    discountAll: boolean;
    /** 作为押金退款 */
    deposited: boolean;
    /** 计算业绩 */
    performed: boolean;
    /** 使用优惠券结算 */
    settleCoupon: boolean;
    /** 美团、饿了么、抖音名称 */
    extNames: string;
    /** 第X杯特价 */
    specials: string;
    /** 可作为配菜 */
    side: boolean;
    /** 自动出库 */
    autoOut: boolean;
    /** 任点主菜 */
    primary: boolean;
    /** 数量由其他确定 */
    byOtherSure: boolean;
    /** 禁止修改数量 */
    prohibitQty: boolean;
    /** 作为库存沽清 */
    soldStock: boolean;
    /** 跟人数有关 */
    relatePeople: boolean;
    /** 点单时合并 */
    orderMerge: boolean;
    /** 保质期（天） */
    expiryDay: number;
    /** 延迟打印分钟数 */
    delayMinute: number;
    /** 单内限点 */
    orderLimitNumber: number;
    /** 预警数量 */
    warnNumber: number;
    /** 特价商品 */
    spec: boolean;
    /** 销冠 */
    crown: boolean;
    /** 在电子菜谱隐藏 */
    hideInElectric: boolean;
    /** 在服务员小程序隐藏 */
    hideInWaiter: boolean;
    /** 从电子秤中读取 */
    readElectric: boolean;
    /** 设置时需要传true或者false,点餐时是否弹出配菜 */
    popSide?: boolean;
    /** 设置时需要传true或者false,点菜弹出多单位选择框 */
    popUnit?: boolean;
    /** 设置时需要传true或者false,点菜弹出数量确认框 */
    popNumber?: boolean;
    /** 设置时需要传true或者false,点菜时默认显示本类做法 */
    popCook?: boolean;
    /** 需要收取服务费 */
    takeServiceFee: boolean;
    /** 菜品简介(富文本) */
    markdownDetail: string;
    /** 菜品多单位列表 */
    dishUnits: Partial<IPtDishUnit>[];
    /** 菜品套餐固定项列表 */
    fixedList: Array<Record<string, any>>;
    /** 菜品套餐任选项列表 */
    optionalList: Array<Record<string, any>>;
    /** 菜品套餐可选项列表 */
    groupList: Array<Record<string, any>>;
};
/**
 * 扩展的基础数据类型
 * 包括 临时的类型
 */
export declare type IPtDishExt = IPtDish & {

    /** 是否是套餐 */
    isTC: boolean;
    /** 菜品单位 */
    dishUnits: IPtDishUnit[]


    // ------沽清类型------------------------
    // 是否沽清
    isSellOut?: boolean;
    // 当前沽清剩余的值
    sellOutCount?: string
    // 原始沽清接口返回的对象
    sellOut?: IPtDishSoldOut

    // ------特殊价格------------------------
    specialPrice: IPtDishSpecialPrice[]
    // 特殊价格的类型如果是：CRM 就通过 "outTypeNo" 与该属性匹配，例：sp.type === 'CRM' && order?.cardTypeLid && sp.outTypeNo === order.cardTypeLid
    cardTypeLid?: string
    // 特殊价格的类型如果是：TBL 就通过 "outTypeNo" 与该属性匹配，例：sp.type === 'TBL' && order?.tableTypeLid && sp.outTypeNo === order.tableTypeLid
    tableTypeLid?: string
    // 特殊价格的类型如果是：TIME 就通过 "outTypeNo" 与该属性匹配，例：sp.type === 'TIME' && order?.checkoutTimeId && sp.outTypeNo === order.checkoutTimeId
    checkoutTimeId?: string
};

// 特殊价格
declare type IPtDishSpecialPrice = {
    // 价格类型
    type: DishPriceSpecialTypeEnum;
    // 菜品 lid
    dishLid: string
    outTypeNo: string;
    // 当前这个类型的价格
    price: number;
    // 单位
    unit: string;
    // 后端返回的key
    key: string;
    festival?: string;
}
