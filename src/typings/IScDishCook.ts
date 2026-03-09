/**
 * 菜品做法
 */
export declare type IScDishCook = {
  typeList: IScDishCookType[];
  cookList: IScDishCookCook[];
};

//
export interface IScDishCookType {
  bukeduoxuan: boolean;
  lid: string;
  mid: string;
  name: string;
  showinyaoqiu: boolean;
  sid: string;
}

export interface IScDishCookCook {
  canyidazhe: boolean;
  id: string;
  isbendi: boolean;
  jiage: number;
  leibie?: string;
  lid: string;
  mid: string;
  mulselfamount: boolean;
  name: string;
  shifuochenyushuliang: boolean;
  shouqifuwuwei: boolean;
  sid: string;
  status: number;
  tasteLid?: string;
}
