// Mock typings for @yd/api-pos4plugin/typings
export interface IScStore {
  id?: string;
  name?: string;
  oem?: string;
  [key: string]: any;
}

export interface IScMerchant {
  id?: string;
  name?: string;
  [key: string]: any;
}

export interface IDwdApplyPay {
  id?: string;
  amount?: number;
  [key: string]: any;
}

export interface IDwdBill {
  id?: string;
  billNo?: string;
  [key: string]: any;
}

export interface IPtDishUnit {
  id?: string;
  name?: string;
  [key: string]: any;
}

export interface IPtDishMap {
  id?: string;
  dishId?: string;
  [key: string]: any;
}

export interface IDwdPay {
  id?: string;
  payType?: string;
  amount?: number;
  [key: string]: any;
}

export interface RestrictModeEnum {
  NONE?: string;
  TIME?: string;
  QUANTITY?: string;
}

export enum SoldTypeEnum {
  AVAILABLE = 'AVAILABLE',
  SOLD_OUT = 'SOLD_OUT',
  TEMPORARILY_UNAVAILABLE = 'TEMPORARILY_UNAVAILABLE',
}
