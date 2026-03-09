/** 送单菜品的做法 */
export declare type IDwdTaste = {
    /** 做法 lid，如果是手写做法，不用填，非手写必填 */
    tasteLid: string;
    /** 做法名称，如果是手写做法，该字段必填 */
    name: string;
    /** 做法价格，如果是手写做法输入了价格，该字段必填 */
    price: string;
    /** 是否手写做法 */
    handwriting: boolean;
    /** 做法数量，非必填 */
    number: string;
};
