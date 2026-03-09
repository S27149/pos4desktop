export declare type IPtDishFlavor = {
  /** 物理编号 */
  pid: string;
  /** 租户号 */
  mid: string;
  /** 门店号 */
  sid: string;
  /** 逻辑编号 */
  lid: string;
  /** 口味名称 */
  name: string;
  /** 类型编号 */
  flavorTypeCode: string;
  /** 乐观锁 */
  revision: number;
  /** 创建人 */
  createdBy: string;
  /** 创建时间 */
  createdTime: string;
  /** 更新人 */
  updatedBy: string;
  /** 更新时间 */
  updatedTime: string;
};

