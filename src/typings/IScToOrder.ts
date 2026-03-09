import { IScDish } from '@/typings/IScDish';

export interface IScToOrder {
  lid: string; // 订单lid, 必填
  remark?: string; // 下单备注，非必填
  banquet?: boolean; // 酒席模式点单，预留给后面酒席点单，当前先传false
  foods: IScToOrderFood[];
}

export interface IScToOrderFood extends IScDish {
  cusLid?: string; // 自定义的商品 id
  foodNo: string; // 商品lid, 必填
  foodName: string; // 商品名称，修改菜品时必填
  foodProPrice: number | null; // 商品价格，修改价格时，必填
  foodUnit: string; // 商品单位，必填
  foodNumber: string; // 下单数量，必填
  send: boolean; // 是否赠送
  sendFor?: string; // 赠送原因，非必填
  // 是否修改价格
  modPrice?: boolean;
  modName?: boolean; // 是否修改菜品
  remark?: string; // 菜品备注
  subFoods?: IScToOrderSubFood[];
  sideFoods?: SideFood[];
  cooks?: IScToOrderCook[];
}

interface IScToOrderSubFood {
  foodNo: string; // 商品lid, 必填
  foodName: string; // 商品名称，修改菜品时必填
  foodUnit: string; // 单位
  foodProPrice: number; // 子菜附加价格
  foodNumber: number; // 子菜数量，必填
}

interface SideFood {
  // 该菜品配菜列表
  // 根据实际情况定义字段
}

export interface IScToOrderCook {
  key?: string;
  name: string; // 食法名称
  tastes?: Taste[];
  areas?: Area[];
  flavors?: Flavor[];
  requires?: Require[];
  foods?: IScToOrder['foods'] & { lid: string }[];
}

interface Taste {
  tasteLid?: string; // 做法lid，如果是手写做法，不用填，非手写必填
  name: string; // 做法名称, 如果是手写做法，该字段必填
  price?: number; // 做法价格, 如果是手写做法输入了价格，该字段必填
  handwriting: boolean; // 是否手写做法，true: 是，false: 否
  number?: number; // 做法数量，非必填，如果做法打钩了需要输入数量才需要填写
  mulselfamount: boolean;
  shifuochenyushuliang: boolean;
  shouqifuwuwei: boolean;
  jiage: number;
}

interface Area {
  areaLid: string; // 部位lid, 必填
  name?: string; // 非必填
}

interface Flavor {
  flavorLid: string; // 口味lid，必填
  name?: string; // 非必填
}

interface Require {
  requireLid: string; // 要求lid
  name?: string; // 非必填
}
