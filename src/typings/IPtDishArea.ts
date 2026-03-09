/** 部位 */
export declare type IPtDishArea = {
    /** 物理编号 */
    pid: string;
    /** 租户号 */
    mid: string;
    /** 门店号 */
    sid: string;
    /** 逻辑编号 */
    lid: string;
    /** 菜品编号 */
    dishCode: string;
    /** 小类编号 */
    dishTypeCode: string;
    /** 大类编号 */
    dishSupperTypeCode: string;
    /** 部位名称 */
    name: string;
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

