import Decimal from 'decimal.js';
import { isNil, isNumber, isString } from 'lodash-es';

// 🎯 精度修正位数
const INPUT_PRECISION = 10;

/**
 * 通用排序工具
 *
 * 排序规则：
 * 1. 按传入的 key 顺序依次比较（多 key 排序）
 * 2. 对于每个 key：
 *    - 值为 null / undefined 的，优先级最高（排最前）
 *    - 其余值按数字升序排列：0 → 1 → 2 → 3 ...
 * 3. 当前 key 相等时，继续比较下一个 key
 * 4. 所有 key 都相等时，保持原顺序（稳定排序）
 *
 * @param list 需要排序的数组（不会修改原数组）
 * @param keys 排序字段优先级数组，例如 ['idx', 'showOrder', 'showorder']
 * @returns 排序后的新数组
 */
export const sortUtils = <T extends Record<string, any>>(list: T[], keys: (keyof T & string)[]): T[] => {
  // 使用展开运算符拷贝一份，避免修改原数组
  return [...list].sort((a: T, b: T): number => {
    // 按 key 优先级依次比较
    for (const key of keys) {
      const av = a[key];
      const bv = b[key];

      const aEmpty = isNil(av);
      const bEmpty = isNil(bv);

      // 两个值都为空，继续比较下一个 key
      if (aEmpty && bEmpty) continue;

      // 空值优先级最高
      if (aEmpty) return -1;
      if (bEmpty) return 1;

      // 都存在，按数字升序比较
      const diff = Number(av) - Number(bv);
      if (diff !== 0) return diff;
    }

    // 所有 key 都相等
    return 0;
  });
};

/**
 * 📊 比较两个数字的大小，考虑空值
 *
 * @param a - 第一个数字
 * @param b - 第二个数字
 * @returns 差值（a - b），如果 a 或 b 为空则视为 0
 */
export const compareNumber = (a: number, b: number) => (a || 0) - (b || 0);

/**
 * 🔢 安全转换为 Decimal（带精度修正）
 *
 * @param value - 待转换的数值，支持 number 或 string 类型
 * @returns Decimal 实例或 null（转换失败时）
 */
const toDecimal = (value: number | string): Decimal | null => {
  try {
    return isNumber(value) ? new Decimal(value.toFixed(INPUT_PRECISION)) : new Decimal(value);
  } catch {
    return null;
  }
};

/**
 * 🎯 数值倍率格式化工具
 *
 * 用于在"倍率放大/缩小"与"精度修正"之间自由切换。
 *
 * ✨ 示例：
 * - formatNumberByMultiplier(0.1567, { direction: 'multiply' }) → "15.67"
 * - formatNumberByMultiplier(15.67, { direction: 'divide' }) → "0.1567"
 * - formatNumberByMultiplier(0.1 + 0.2) → "0.3" ✅（自动修正浮点精度）
 *
 * @param value - 待格式化的数值，支持 number、string、undefined、null 类型
 * @param options - 配置选项
 * @param options.direction - 转换方向：'multiply' 放大，'divide' 还原，不传则仅做精度修正
 * @param options.multiplier - 倍率，默认 100（百分比）
 * @param options.decimals - 四舍五入时保留的小数位数，默认 2
 * @param options.forceDecimals - 当指定 decimals 时，是否强制保留小数位（即使小数部分全为0），默认 true
 * @param options.round - 是否四舍五入，默认 false（已废弃，建议使用 forceDecimals）
 * @param options.invalidReturnValue - 无效输入时返回的默认值，默认 "0"
 * @param options.integer - 是否返回整数（四舍五入），默认 false
 * @param options.min - 最小值限制，传入 -1 或 '-1' 时不做最小值限制
 * @param options.max - 最大值限制
 * @param options.onMaxComplete - 到达最大值时的回调
 * @param options.onMinComplete - 到达最小值时的回调
 * @returns 格式化后的字符串
 */
export const formatNumberByMultiplier = (
  value: number | string | undefined | null,
  options: Pick<BaseCalcOptions, 'decimals' | 'invalidReturnValue' | 'integer' | 'min' | 'max'> & {
    /**
     * 🔄 转换方向：
     * - 'multiply' 👉 将原值放大（如 0.1567 → 15.67）
     * - 'divide' 👉 将倍率值还原为原值（如 15.67 → 0.1567）
     * - 不传则不进行倍率转换，只做精度修正
     */
    direction?: 'multiply' | 'divide';

    /** 📈 倍率，默认 100（百分比） */
    multiplier?: number;

    /** 🎯 是否强制保留小数位（默认 true） */
    forceDecimals?: boolean;

    /** ⚖️ 是否四舍五入（默认 false，已废弃，建议使用 forceDecimals） */
    round?: boolean;

    /** ⬆️ 到达最大值时的回调 */
    onMaxComplete?: () => void;

    /** ⬇️ 到达最小值时的回调 */
    onMinComplete?: () => void;
  } = {},
): string => {
  const {
    direction,
    multiplier = 100,
    decimals = 2,
    forceDecimals,
    round = false,
    invalidReturnValue = '0',
    integer,
    min,
    max,
    onMaxComplete,
    onMinComplete,
  } = options;

  // 🚫 无效输入直接返回默认值
  if (isNil(value) || value === '') return String(invalidReturnValue);

  // ✅ 转为 Decimal 并修正浮点精度
  const num = toDecimal(value as number | string);
  if (!num || !num.isFinite()) return String(invalidReturnValue);

  // 🔁 仅当 direction 有值时才执行倍率转换
  let result = num;
  if (direction === 'multiply') {
    result = num.mul(multiplier);
  } else if (direction === 'divide') {
    // ⚠️ 除法操作：检查分母不能为 0
    if (multiplier === 0) {
      console.error('[formatNumberByMultiplier] 除法操作时 multiplier 不能为 0');
      return String(invalidReturnValue);
    }
    result = num.div(multiplier);
  }

  // 🎯 使用 formatNumberPlus 进行格式化
  // 优先使用 forceDecimals，如果未提供则使用 round 作为 forceDecimals 的值
  return formatNumberPlus(result.toNumber(), {
    decimals,
    forceDecimals: forceDecimals !== undefined ? forceDecimals : round,
    invalidReturnValue,
    integer,
    min,
    max,
    onMaxComplete,
    onMinComplete,
  });
};

// 📤 返回值类型
type ReturnValueType = 'string' | 'number';

/**
 * 🔧 操作类型
 * - 'add': 加法运算
 * - 'reduce': 减法运算
 * - 'multiply': 乘法运算
 * - 'divide': 除法运算
 */
type OperationType = 'add' | 'reduce' | 'multiply' | 'divide';

// ⚙️ 通用计算配置
interface BaseCalcOptions {
  /** 🎯 小数位数（默认 2） */
  decimals?: number;
  /** ⬇️ 最小值限制 */
  min?: number | string | undefined | null;
  /** ⬆️ 最大值限制 */
  max?: number | string | undefined | null;
  /** 🚫 无效输入时返回的默认值 */
  invalidReturnValue?: string | number;
  /** 📤 返回值类型 */
  returnValueType?: ReturnValueType;
  /** 🔢 是否返回整数（默认 false） */
  integer?: boolean;
}

/**
 * ✨ 数值格式化增强版（带精度修正）
 *
 * 💡 用于简单的数值格式化场景，自动修正浮点精度问题
 *
 * ✨ 示例：
 * - formatNumberPlus(0.1 + 0.2) // => "0.3"
 * - formatNumberPlus(1.567, { decimals: 2 }) // => "1.57"
 * - formatNumberPlus(1.567, { integer: true }) // => "2" (四舍五入为整数)
 * - formatNumberPlus(10, { max: 5 }) // => "5" (限制最大值)
 * - formatNumberPlus(0.00, { decimals: 2, forceDecimals: true }) // => "0.00" (强制保留2位小数)
 * - formatNumberPlus(0.00, { decimals: 2, forceDecimals: false }) // => "0" (不强制，自动去除尾部0)
 *
 * @param value - 待格式化的数值，支持 number、string、undefined、null 类型
 * @param options - 配置选项
 * @param options.decimals - 小数位数，如不指定则自动去除多余的 0
 * @param options.forceDecimals - 当指定 decimals 时，是否强制保留小数位（即使小数部分全为0），默认 true
 * @param options.invalidReturnValue - 无效输入时返回的默认值，默认 "0"
 * @param options.integer - 是否返回整数（四舍五入），默认 false
 * @param options.min - 最小值限制，传入 -1 或 '-1' 时不做最小值限制
 * @param options.max - 最大值限制
 * @param options.onMaxComplete - 到达最大值时的回调
 * @param options.onMinComplete - 到达最小值时的回调
 * @returns 格式化后的字符串
 */
export function formatNumberPlus(
  value: number | string | undefined | null,
  options: Pick<BaseCalcOptions, 'decimals' | 'invalidReturnValue' | 'integer' | 'min' | 'max'> & {
    /** 🎯 是否强制保留小数位（默认 true） */
    forceDecimals?: boolean;
    /** ⚖️ 是否四舍五入（默认 true），false 时直接截断 */
    round?: boolean;
    /** ⬆️ 到达最大值时的回调 */
    onMaxComplete?: () => void;
    /** ⬇️ 到达最小值时的回调 */
    onMinComplete?: () => void;
  } = {},
): string {
  const {
    decimals,
    forceDecimals = true,
    round = true,
    invalidReturnValue = '0',
    integer = false,
    min,
    max,
    onMaxComplete,
    onMinComplete,
  } = options;

  // 🚫 无效输入直接返回默认值
  if (isNil(value) || value === '') {
    return String(invalidReturnValue);
  }

  // 🎯 处理输入中的状态（以小数点结尾或包含尾部零）
  if (isString(value) && !integer) {
    // ❌ 检测多个小数点的无效输入，如 "0.000.2"
    const dotCount = (value.match(/\./g) || []).length;
    if (dotCount > 1) {
      // 只保留第一个小数点及之前的内容，截断后面的部分
      const firstDotIndex = value.indexOf('.');
      const secondDotIndex = value.indexOf('.', firstDotIndex + 1);
      return value.substring(0, secondDotIndex);
    }

    // 以小数点结尾的情况，如 "0."
    if (value.endsWith('.')) {
      return value;
    }

    // 包含小数点且有尾部零的情况，如 "0.000", "1.200"
    if (value.includes('.')) {
      const num = toDecimal(value);
      if (num && num.isFinite()) {
        const normalizedValue = num.toString();
        // 如果转换后的值与原值不同，说明原值有尾部零或多余的0，保留原始输入
        if (normalizedValue !== value) {
          return value;
        }
      }
    }
  }

  // ✅ 转换并修正浮点精度
  let num = toDecimal(value as number | string);
  if (!num || !num.isFinite()) {
    return String(invalidReturnValue);
  }

  // 📏 限制范围
  let result = num.toNumber();
  let hitMin = false;
  let hitMax = false;

  if (!isNil(min) && min !== '' && min !== -1 && min !== '-1') {
    const minNum = toDecimal(min as number | string);
    if (minNum && minNum.isFinite()) {
      const minValue = minNum.toNumber();
      if (result < minValue) {
        hitMin = true;
        result = minValue;
      }
    }
  }
  if (!isNil(max) && max !== '') {
    const maxNum = toDecimal(max as number | string);
    if (maxNum && maxNum.isFinite()) {
      const maxValue = maxNum.toNumber();
      if (result > maxValue) {
        hitMax = true;
        result = maxValue;
      }
    }
  }
  num = new Decimal(result);

  // 🔔 触发回调
  if (hitMax && onMaxComplete) {
    onMaxComplete();
  }
  if (hitMin && onMinComplete) {
    onMinComplete();
  }

  // 🎯 根据 round 参数选择舍入模式
  const roundingMode = round ? Decimal.ROUND_HALF_UP : Decimal.ROUND_DOWN;

  // 🔢 如果开启整数模式，返回四舍五入/截断后的整数
  if (integer) {
    return num.toFixed(0, roundingMode);
  }

  // 🎯 如果未指定 decimals，使用 toString() 自动去除多余的 0
  if (isNil(decimals)) {
    return num.toString();
  }

  // 🎯 如果指定了 decimals，根据 forceDecimals 决定是否保留尾部的 0
  const fixed = num.toFixed(decimals, roundingMode);
  if (forceDecimals) {
    return fixed;
  }

  // 📌 不强制保留小数位时，自动去除尾部的 0（如 "0.00" → "0"，"1.20" → "1.2"）
  return new Decimal(fixed).toString();
}


/**
 * 🧮 通用数值计算工具（支持 + - × ÷、限制范围、浮点修正）
 *
 * ✨ 示例：
 * - calcNumber({ value: 1.1, oper: 'add', operand: 0.2 }) // => "1.3"
 * - calcNumber({ value: 0.3, oper: 'multiply', operand: 0.5 }) // => "0.15"
 * - calcNumber({ value: 10, oper: 'reduce', operand: 3, min: 5 }) // => "7"
 * - calcNumber({ value: 1.567, oper: 'add', operand: 0, integer: true }) // => "2"
 *
 * @param options - 配置选项
 * @param options.value - 当前值，支持 number、string、undefined、null 类型
 * @param options.oper - 操作类型：'add'(加)、'reduce'(减)、'multiply'(乘)、'divide'(除)
 * @param options.operand - 操作数，加减时是变化量，乘除时是系数。不合法值（undefined、null等）在加减法时默认为0，乘除法时默认为1
 * @param options.decimals - 小数位数，默认 2
 * @param options.forceDecimals - 当指定 decimals 时，是否强制保留小数位（即使小数部分全为0），默认 true
 * @param options.min - 最小值限制，默认 0，传入 -1 或 '-1' 时不做最小值限制
 * @param options.max - 最大值限制
 * @param options.integer - 是否返回整数，默认 false
 * @param options.invalidReturnValue - 无效输入时返回的默认值
 * @param options.onMaxComplete - 到达最大值时的回调
 * @param options.onMinComplete - 到达最小值时的回调
 * @returns 计算后格式化的字符串
 */
export function calcNumber(
  options: Omit<BaseCalcOptions, 'returnValueType'> & {
    /** 📊 当前值 */
    value: number | string;
    /** 🔧 操作类型 */
    oper: OperationType;
    /** 🔢 操作数（加减时是变化量，乘除时是系数），支持任意值，默认 1 */
    operand?: number | string | undefined | null;
    /** 🎯 是否强制保留小数位（默认 true） */
    forceDecimals?: boolean;
    /** ⬆️ 到达最大值时的回调 */
    onMaxComplete?: () => void;
    /** ⬇️ 到达最小值时的回调 */
    onMinComplete?: () => void;
  },
): string {
  const {
    value,
    oper,
    operand,
    min = 0,
    max,
    decimals,
    forceDecimals,
    integer,
    invalidReturnValue = '0',
    onMaxComplete,
    onMinComplete,
  } = options;

  // ✅ 使用 Decimal 进行高精度运算
  // 🎯 根据运算类型设置默认值：加减法默认0，乘除法默认1
  const defaultValue = oper === 'add' || oper === 'reduce' ? new Decimal(0) : new Decimal(1);
  const num = toDecimal(value as number | string) || defaultValue;

  // 🎯 处理 operand：如果是 undefined/null 或转换失败，使用 defaultValue
  let operandDecimal: Decimal;
  if (isNil(operand)) {
    operandDecimal = defaultValue;
  } else {
    operandDecimal = toDecimal(operand as number | string) || defaultValue;
  }

  // ⚠️ 除法操作：检查除数不能为 0
  if (oper === 'divide' && (operand === 0 || operand === '0')) {
    console.error('[calcNumber] 除法操作时 operand 不能为 0');
    return String(invalidReturnValue);
  }

  // 🔧 运算逻辑映射
  const operations = {
    add: () => num.add(operandDecimal),
    reduce: () => num.sub(operandDecimal),
    multiply: () => num.mul(operandDecimal),
    divide: () => num.div(operandDecimal),
  };

  const calculated = operations[oper]();
  const calculatedNumber = calculated.toNumber();

  // 🎯 使用 formatNumberPlus 进行格式化（包含范围限制和回调触发）
  return formatNumberPlus(calculatedNumber, {
    decimals,
    forceDecimals,
    integer,
    invalidReturnValue,
    min,
    max,
    onMaxComplete,
    onMinComplete,
  });
}

/**
 * 🔗 链式连续数值计算（底层复用 calcNumber）
 *
 * ✨ 示例：
 * ```ts
 * const result = calcNumberPlus(1.1)
 *      .add(0.2)        // 1.3
 *      .multiply(1.5)   // 1.95
 *      .reduce(0.05)    // 1.9
 *      .divide(2)       // 0.95
 *      .result()        // 0.95
 * ```
 *
 * @param value - 初始值，支持 number 或 string 类型
 * @param options - 全局配置选项（会应用到所有链式操作）
 * @param options.decimals - 小数位数，默认 2
 * @param options.min - 最小值限制，默认 0，传入 -1 或 '-1' 时不做最小值限制
 * @param options.max - 最大值限制
 * @param options.integer - 是否返回整数，默认 false
 * @param options.invalidReturnValue - 无效输入时返回的默认值
 * @returns 包含链式操作方法的对象
 */
export const calcNumberPlus = (value: number | string, options: BaseCalcOptions = {}) => {
  let currentValue: number | string = value;

  const ops = {
    add: (operand: number | string | undefined | null) => {
      currentValue = calcNumber({ value: currentValue, oper: 'add', operand, ...options });
      return ops;
    },
    reduce: (operand: number | string | undefined | null) => {
      currentValue = calcNumber({ value: currentValue, oper: 'reduce', operand, ...options });
      return ops;
    },
    multiply: (operand: number | string | undefined | null) => {
      currentValue = calcNumber({ value: currentValue, oper: 'multiply', operand, ...options });
      return ops;
    },
    divide: (operand: number | string | undefined | null) => {
      currentValue = calcNumber({ value: currentValue, oper: 'divide', operand, ...options });
      return ops;
    },
    result: () => currentValue,
  };

  return ops;
};
