import { BillDetailTypeFoodStatusEnum } from '@/pages/Bill/typings';
import { OrderStatusEnum } from '@yd/api-pos4plugin/enums';

/**
 * 从接口返回的做法类型
 */
export declare type CookResponse = {
  // 唯一标识符
  lid: string;
  // 唯一标识符
  id: string;
  // 做法名
  name: string;
  // 门店id
  sid: string;
  // 商户id
  mid: string;
  // 价格
  jiage: string;
  canyidazhe: boolean;
  isbendi: boolean;
  leibie: string;
  /** 成本价 */
  chengbenjiage: string;
  /** 做法总价乘以菜品数量 */
  shifuochenyushuliang: boolean;
  /** 做法总价乘以自身数量 */
  mulselfamount: boolean;
  shouqifuwuwei: boolean;
  status: string;
};

/**
 * 从接口返回的【菜品要求】类型
 */
export declare type CookRequireResponse = {
  // 不可多选
  bukeduoxuan?: boolean;
  // 唯一标识符
  lid: string;
  mid?: string;
  // 要求名
  name: string;
  // 显示要求
  showinyaoqiu?: true;
  // 门店sid
  sid?: string;
  // 价格
  jiage?: string;
  // 类别筛选
  leibie?: string;
};

// BillOpsDetail接口返回的数据

export declare type BillOpsDetailResponse = {
  // 部位
  areas: any[];
  // 做法列表
  cooks: BillOpsCookItem[];
  // 口味列表
  flavors: BillOpsFlavorItem[];
  // 菜品列表
  foods: BillOpsFoodItem[];
  // 订单信息
  order: BillOpsOrderInfo;
  // 要求
  requires: BillOpsAreaItem[];
  // 口味信息
  tastes: BillOpsTasteItem[];
};

/** 菜品做法项 */
export interface BillOpsCookItem {
  /** 做法总金额（含口味） */
  amount: string;
  /** 折扣金额 */
  discountAmount: string;
  /** 对应订单ID */
  dwdBillId: string;
  /** 对应订单明细ID */
  dwdBillLid: string;
  /** 对应菜品LID */
  dwdFoodLid: string;
  /** 做法LID */
  lid: string;
  /** 商户ID */
  mid: string;
  /** 做法名称 */
  name: string;
  /** 报表日期 */
  reportDate: string;
  /** 服务费金额 */
  serviceChargeAmount: string;
  /** 门店ID */
  sid: string;
  /** 口味金额（tasteAmount = amount - basePrice） */
  tasteAmount: string;
}

/** 菜品口味项 */
export interface BillOpsFlavorItem {
  /** 对应订单ID */
  dwdBillId: string;
  /** 对应订单明细ID */
  dwdBillLid: string;
  /** 对应做法LID */
  dwdCookLid: string;
  /** 对应菜品LID */
  dwdFoodLid: string;
  /** 口味LID（业务定义的） */
  flavorLid: string;
  /** 口味记录LID */
  lid: string;
  /** 商户ID */
  mid: string;
  /** 口味名称 */
  name: string;
  /** 报表日期 */
  reportDate: string;
  /** 门店ID */
  sid: string;
}

// 菜品账单中的状态枚举
export enum BillOpsFoodStatus {
  PENDING = '待送',
  SENT = '送单',
  SERVED = '上菜',
  URGE = '催菜',
  WAKE = '叫起',
  REFUND = '退菜',
}

/** 菜品项 */
export interface BillOpsFoodItem {
  /** 区域名称（如宴会厅） */
  areaName: string;
  /** 辅助数量 */
  assistNumber: string;
  /** 是否为宴会菜品 */
  banquet: boolean;
  /** 宴会人数 */
  banquetNumber: string;
  /** 退菜金额 */
  cancelAmount: string;
  /** 退菜数量 */
  cancelNumber: string;
  /** 结账时段名称 */
  checkoutTimeName: string;
  /** 是否儿童菜品 */
  chlid: boolean;
  /** 日（报表日） */
  day: string;
  /** 折扣金额 */
  discountAmount: string;
  /** 折扣率 */
  discountRate?: string;
  /** 是否手动打折 */
  discountByMan: boolean;
  /** 是否为拆分菜 */
  divided: boolean;
  /** 菜品金额 */
  foodAmount: string;
  /** 菜品基本单位 */
  foodBasicUnit: string;
  /** 菜品分类名称 */
  foodCategoryName: string;
  /** 菜品编码 */
  foodCode: string;
  /** 菜品名称 */
  foodName: string;
  /** 菜品唯一编号 */
  foodNo: string;
  /** 菜品下单数量 */
  foodNumber: string;
  /** 菜品原价 */
  foodOrgPrice: string;
  /** 菜品促销价 */
  foodProPrice: string;
  /** 菜品备注 */
  foodRemark: string;
  /** 菜品状态（如 SENT） */
  foodStatus: keyof typeof BillOpsFoodStatus;
  /** 菜品大类名称 */
  foodSuperCategoryName: string;
  /** 菜品显示单位 */
  foodUnit: string;
  /** 菜品在订单中的顺序索引 */
  idxInBill: string;
  /** 是否修改了价格 */
  isModPrice: boolean;
  /** 是否重命名 */
  isRename: boolean;
  /** 菜品LID */
  lid: string;
  /** 商户ID */
  mid: string;
  /** 月（报表月） */
  month: string;
  /** 排序字段 */
  orderBy: string;
  /** 下单时间 */
  orderingTime: string;
  /** 下单时间段名称 */
  orderingTimeName: string;
  /** 是否打包 */
  pack: boolean;
  /** 实付金额 */
  paidAmount: string;
  /** 实付数量 */
  paidNumber: string;
  /** 加工费金额 */
  processingFee: string;
  /** 加工费折扣金额 */
  processingFeeDiscount: string;
  /** 加工服务费金额 */
  processingFeeService: string;
  /** 促销金额 */
  promotionAmount: string;
  /** 附加备注 */
  remark: string;
  /** 报表日期 */
  reportDate: string;
  /** 订单主键 */
  saasOrderKey: string;
  /** 订单编号 */
  saasOrderNo: string;
  /** 是否已出菜 */
  send: boolean;
  /** 出菜金额 */
  sendAmount: string;
  /** 出菜数量 */
  sendNumber: string;
  /** 服务费金额 */
  serviceChargeAmount: string;
  /** 门店名称 */
  shopName: string;
  /** 门店ID */
  sid: string;
  /** 是否是配菜 */
  side: boolean;
  /** 开始时间 */
  startTime: string;
  /** 桌台名称 */
  tableName: string;
  /** 是否禁止打印 */
  unprintable: boolean;
  /** 年（报表年） */
  year: string;
  /** 赠送人 */
  sendBy?: string;
}

/** 订单信息 */
export interface BillOpsOrderInfo {
  /** 区域LID */
  areaLid: string;
  /** 区域名称 */
  areaName: string;
  /** 是否宴会 */
  banquet: boolean;
  /** 宴会金额 */
  banquetAmount: string;
  /** 宴会人数 */
  banquetNumber: string;
  /** 账单名称（通常为桌台名） */
  billName: string;
  /** 结账时段名称 */
  checkoutTimeName: string;
  /** 会员昵称 */
  memberName?: string;
  /** 卡号 */
  cardNo?: string;
  /** 会员余额 */
  cardBalance?: string;
  /** 积分 */
  cardPoints?: string;
  /** 创建人ID */
  createBy: string;
  /** 赠送人ID */
  sendBy?: string;
  /** 日（报表日） */
  day: string;
  /** 折扣金额 */
  discountAmount: string;
  /** 折扣率 */
  discountRate: string;
  /** 折扣lid */
  discountLid: string;
  /** 每位宴会金额 */
  eachBanquetAmount: string;
  /** 总菜品金额 */
  foodAmount: string;
  /** 小时（报表小时） */
  hour: string;
  /** 订单LID */
  lid: string;
  /** 商户ID */
  mid: string;
  /** 月（报表月） */
  month: string;
  /** 订单状态（如 UNSETTLED） */
  orderStatus: OrderStatusEnum;
  /** 订单子类型（如 DINE_IN） */
  orderSubType: string;
  /** 实付总金额 */
  paidAmount: string;
  /** 用餐人数 */
  personNum: string;
  /** 促销金额 */
  promotionAmount: string;
  /** 报表日期 */
  reportDate: string;
  /** 订单主键 */
  saasOrderKey: string;
  /** 订单编号 */
  saasOrderNo: string;
  /** 服务费费率（如0.1） */
  serviceChargeRate: string;
  /** 服务费 */
  serviceChargeAmount?: string;
  /** 门店名称 */
  shopName: string;
  /** 门店ID */
  sid: string;
  /** 开始时间 */
  startTime: string;
  /** 桌台LID */
  tableLid: string;
  /** 桌台名称 */
  tableName: string;
  /** 桌台类型LID */
  tableTypeLid: string;
  /** 桌台类型名称 */
  tableTypeName: string;
  /** 年（报表年） */
  year: string;
  /** 支付二维码 */
  payQrCode?: string;
  /** 支付平台的单号 */
  payTradeNo?: string;
}

/** 口味项 */
export interface BillOpsTasteItem {
  /** 对应订单ID */
  dwdBillId: string;
  /** 对应订单明细ID */
  dwdBillLid: string;
  /** 对应做法LID */
  dwdCookLid: string;
  /** 对应菜品LID */
  dwdFoodLid: string;
  /** 对应菜品LID */
  foodNo: string;
  /** 口味LID（业务定义的） */
  tasteLid: string;
  /** 口味记录LID */
  lid: string;
  /** 商户ID */
  mid: string;
  /** 口味名称 */
  name: string;
  /** 对应菜品LID */
  number: number;
  /** 报表日期 */
  reportDate: string;
  /** 门店ID */
  sid: string;
}

/** 区域项 */
export interface BillOpsAreaItem {
  /** 区域LID */
  areaLid: string;
  /** 区域名称 */
  areaName: string;
  /** 该区域的菜品金额 */
  areaFoodAmount: string;
  /** 该区域的宴会金额 */
  areaBanquetAmount: string;
  /** 该区域的总金额 */
  areaTotalAmount: string;
  /** 该区域的报表日期 */
  reportDate: string;
  /** 商户ID */
  mid: string;
  /** 门店ID */
  sid: string;
  /** 该区域的总人数 */
  areaPersonNumber: string;
}

/** 需求项 */
export interface BillOpsRequireItem {
  /** 需求LID */
  requireLid: string;
  /** 需求名称 */
  requireName: string;
  /** 需求的数量 */
  requireNumber: string;
  /** 需求的金额 */
  requireAmount: string;
  /** 报表日期 */
  reportDate: string;
  /** 商户ID */
  mid: string;
  /** 门店ID */
  sid: string;
  /** 需求的描述 */
  description: string;
}

/**
 * listCookAll 接口返回的菜品做法列表
 * @description 这个列表包含了所有可用的菜品做法数据，返回的每个对象代表一种菜品做法。
 */

export interface ListCookAllResponse {
  // 做法列表
  cookList: ListCookAllCookItem[];
  // 做法类别
  typeList: ListCookAllTypeItem[];
}

export interface ListCookAllCookItem {
  /** 是否可以打折，默认为 false */
  canyidazhe: boolean;
  /** 菜品做法的唯一标识 ID */
  id: string;
  /** 是否为本地菜品做法，默认为 false */
  isbendi: boolean;
  /** 菜品做法的价格 */
  jiage: string;
  /** 菜品做法的类别 ID */
  leibie: string;
  /** 菜品做法的 LID */
  lid: string;
  /** 商户 ID */
  mid: string;
  /** 是否允许多次自定义金额 */
  mulselfamount: boolean;
  /** 菜品做法的名称 */
  name: string;
  /** 是否允许超量，默认为 false */
  shifuochenyushuliang: boolean;
  /** 是否为收取服务费项，默认为 false */
  shouqifuwuwei: boolean;
  /** 门店 ID */
  sid: string;
  /** 菜品做法的状态，1 为启用 */
  status: string;
  /** （可选）菜品做法的拼音名称（用于搜索） */
  pingying?: string;
  /** （可选）菜品大类 ID（用于归类） */
  caidalei?: string;
  /** （可选）菜品小类 ID（用于归类） */
  cailei?: string;
}

export interface ListCookAllTypeItem {
  /** 是否可多选，默认为 false */
  bukeduoxuan: boolean;
  /** 菜品类型 LID */
  lid: string;
  /** 商户 ID */
  mid: string;
  /** 菜品类型名称 */
  name: string;
  /** 是否显示要求字段，默认为 false */
  showinyaoqiu: boolean;
  /** 门店 ID */
  sid: string;
}
