import { PosAppTypeEnum } from '@/typings/PosAppTypeEnum';
import { IScMerchant, IScStore } from '@yd/api-pos4plugin/typings';

export declare type ISysPackage = {
  app: PosAppTypeEnum; // 应用名称
  devId?: string; // 设备ID
  sids?: string; // SID集合
  gradual: string; // 是否逐步更新
  ver: string; // 版本号
  lid: string; // LID编号
  installerPackage: string; // 安装包名称
  remark?: string; // 备注信息
  merchantList?: IScMerchant[]; //商户名称
  shopList?: IScStore[]; //门店列表
  mids?: string;
};
