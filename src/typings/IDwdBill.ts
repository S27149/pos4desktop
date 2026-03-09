import {IDwdBillArea, IDwdBillCook, IDwdBillFlavor, IDwdBillRequire, IDwdBillTaste} from "./IDwdCook";
import {IDwdBillFood} from "./IDwdFood";
import {
  CheckOutTypeEnum,
  OrderOpTypeEnum,
  OrderStatusEnum,
  OrderSubTypeEnum,
  OrderTypeEnum,
  RefundStateEnum,
  TransferTypeEnum,
} from '@yd/api-pos4plugin/enums';
import { IDwdPay } from '@yd/api-pos4plugin/typings';
import { DwdPayListItem } from '@yd/api-pos4plugin/services';

export declare type IDwdBill = {
    /** 物理编号 */
    pid: string;
    /** 商户编号 */
    mid: string;
    /** 门店编号 */
    sid: string;
    /** 逻辑编号 */
    lid: string;
    /** 门店名称 */
    shopName: string;
    /** 账单号 */
    saasOrderKey: string;
    /** 账单流水号 */
    saasOrderNo: string;
    /** 账单名称 */
    billName: string;
    /** 日期 */
    reportDate: string;
    /** 年 */
    year: string;
    /** 月 */
    month: string;
    /** 日 */
    day: string;
    /** 时 */
    hour: string;
    /** 季度 */
    season: string;
    /** 客流 */
    personNum: string;
    /** 客单价 */
    amountPerPerson: string;
    /** 流水金额 */
    foodAmount: string;
    /** 折扣额 */
    discountAmount: string;
    /** 服务费 */
    serviceChargeAmount: string;
    /** 零头 */
    fraction: string;
    /** 尾数 */
    mantissa: string;
    /** 计时金额 */
    timingAmount: string;
    /** 计时折扣额 */
    timingDiscountAmount: string;
    /** 计时服务费 */
    timingServiceChargeAmount: string;
    /** 多收金额 */
    overchargeAmount: string;
    /** 少收金额 */
    lessAmount: string;
    /** 优惠金额 */
    promotionAmount: string;
    /** 实收金额 */
    paidAmount: string;
    /** 应收金额 */
    receivableAmount: string;
    /** 退菜金额 */
    cancelAmount: string;
    /** 赠送金额 */
    sendAmount: string;
    /** 开台时间 */
    startTime: string;
    /** 结账时间 */
    checkoutTime: string;
    /** 收银员 */
    checkoutBy: string;
    /** 结账类型 */
    checkType: CheckOutTypeEnum;
    /** 餐段 */
    checkoutTimeName: string;
    /** 消费时长(毫秒) */
    duration: string;
    /** 班次 */
    shiftName: string;
    /** 账单类型 */
    orderSubType: OrderSubTypeEnum;
    /** 取餐号 */
    pickNumber?: string;
    /** 渠道 */
    channelName: string;
    /** 区域编号 */
    areaLid: string;
    /** 区域名称 */
    areaName: string;
    /** 桌台编号 */
    tableLid: string;
    /** 桌台名称 */
    tableName: string;
    /** 桌台类型编号 */
    tableTypeLid: string;
    /** 桌台类型名称 */
    tableTypeName: string;
    /** 前一台名称 */
    preBillName: string;
    /** 转台类型 */
    transferType: TransferTypeEnum;
    /** 转台操作人 */
    transferOperator: string;
    /** 开台人员 */
    createBy: string;
    /** 桌台负责人 */
    tableLeader: string;
    /** 服务员 */
    waiterBy: string;
    /** 三方单号 */
    channelOrderKeyTP: string;
    /** 设备编号 */
    deviceCode: string;
    /** 设备名称 */
    deviceName: string;
    /** 折扣方式 */
    discountRange: string;
    /** 折扣率 */
    discountRate: string;
    /** 打折人 */
    discountBy: string;
    /** 打折时间 */
    discountAt: string;
    /** 折扣lid */
    discountLid: string;
    /** 打折原因 */
    discountFor: string;
    /** 服务率 */
    serviceChargeRate: string;
    /** 零头调整人 */
    fractionBy: string;
    /** 零头调整时间 */
    fractionAt: string;
    /** 零头调整原因 */
    fractionFor: string;
    /** 结算人 */
    settleBy: string;
    /** 结算时间 */
    settleAt: string;
    /** 结算次数 */
    settleCount: string;
    /** 反结账人 */
    cancelBy: string;
    /** 反结账时间 */
    cancelAt: string;
    /** 反结账次数 */
    cancelCount: string;
    /** 发票金额 */
    invoiceAmount: string;
    /** 发票抬头 */
    invoiceTitle: string;
    /** 使用了会员价 */
    isVipPrice: boolean;
    /** 会员类型 */
    cardType: string;
    /** 会员等级 */
    cardLevel: string;
    /** 会员卡号 */
    cardNo: string;
    /** 会员卡lid */
    cardLid: string;
    /** 会员名称 */
    memberName: string;
    /** 会员卡类型 */
    memberTypeName: string;
    /** 会员手机号 */
    phone: string;
    /** 卡余额 */
    cardBalanceBefore: string;
    /** 卡本金 */
    cardPrincipalBefore: string;
    /** 卡赠送 */
    cardGiveBefore: string;
    /** 卡积分 */
    cardPointsBefore: string;
    /** 卡总结余 */
    cardBalanceAfter: string;
    /** 消费总余额 */
    balance: string;
    /** 消费本金 */
    principal: string;
    /** 消费赠送 */
    give: string;
    /** 赠送积分 */
    points: string;
    /** 卡本金结余 */
    cardPrincipalAfter: string;
    /** 卡赠送结余 */
    cardGiveAfter: string;
    /** 卡积分结余 */
    cardPointsAfter: string;
    /** 卡扣款lid */
    cardTaskLid: string;
    /** 备注 */
    saasOrderRemark: string;
    /** 账单类型 */
    orderType: OrderTypeEnum;
    /** 状态 */
    orderStatus: OrderStatusEnum;
    /** 席数 */
    banquetNumber: string;
    /** 单席金额 */
    eachBanquetAmount: string;
    /** 酒席金额 */
    banquetAmount: string;
    /** 酒席菜 */
    banquet: boolean;
    /** 标记 */
    remark: string;
    /** 酒席订金 */
    jiuXiOrderAmount: string;
    /** 乐观锁 */
    revision: string;
    /** 食品卡号 */
    cardNumber: string;
    /** 付款码 */
    authNo: string;
    /** 支付二维码 */
    payQrCode: string;
    /** 支付单号 */
    payTradeNo: string;
    /** 移动支付金额 */
    payAmount: string;
    /** 挂账标识id */
    creditVoucherId: string;
    /** 挂账人lid */
    creditorLid: string;
    /** 挂账人 */
    creditor: string;
    /** 签单人 */
    signer: string;
    /** 签单前余额 */
    creditBalanceBefore: string;
    /** 签单后余额 */
    creditBalanceAfter: string;
    /** 订单操作类型 */
    orderOpType: OrderOpTypeEnum;
    /** 是否上传 */
    upload: boolean;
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
    // 会员卡 id
    cardId?: string;
    // 发票余额
    invoiceBalance?: string;
    // 支付方式列表
    dwdPays?: IDwdPay[];
    // 会员卡类型
    cardTypeLid?: string;
    // 桌台类型 lid
    tableTypeList?: string;
    // 时段 id
    checkoutTimeId?: string;
    // 菜品数据
    dwdFoods?: IDwdBillFood[];
    // 账单状态：true 已关闭，false 未关闭
    close?: boolean
    /** 退款状态 */
    refundState?: RefundStateEnum
  /** 退款金额 */
  refundAmount?:string
};


// 账单页面返回的数据
export declare type  IDwdBillExt = {
    /** 账单数据 */
    order: IDwdBill;
    /** 账单做法数据 */
    cooks: IDwdBillCook[]
    /** 账单口味数据 */
    flavors: IDwdBillFlavor[];
    /** 账单要求数据 */
    requires: IDwdBillRequire[];
    /** 账单部位数据 */
    areas: IDwdBillArea[];
    /** 账单口味数据 */
    tastes: IDwdBillTaste[];
    /** 支付方式 */
    pays: DwdPayListItem[];
    /** 菜品 */
    foods: IDwdBillFood[];
}
