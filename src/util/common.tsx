import { isNil, isString } from 'lodash-es';
import { Tooltip } from 'antd';

/**
 * 安全转换 JSON 数据（字符串或对象），失败时返回默认值。
 *
 * @param data {unknown} - 原始输入，可以是对象或 JSON 字符串。
 * @param defaultValue {T} - 转换失败时返回的默认值。
 *
 * @returns {T} - 转换成功的对象，或默认值。
 *
 * @example
 * formatJson('{"a":1}', {});            // { a: 1 }
 * formatJson({ b: 2 }, {});             // { b: 2 }
 * formatJson('错误的json', { c: 3 });    // { c: 3 }
 * formatJson(null, { fallback: true }); // { fallback: true }
 */
export const formatJson = <T = any,>(data: unknown, defaultValue: T): T => {
  if (data == null) return defaultValue;

  if (typeof data === 'object') return data as T;

  if (typeof data === 'string') {
    try {
      return JSON.parse(data) as T;
    } catch {
      // 无效字符串，返回默认值
    }
  }

  return defaultValue;
};

/**
 * 格式化可选值，支持前缀和默认值，支持泛型类型推断。
 *
 * @param value {any} - 输入的值，可以是任意类型。
 * @param defaultValue {T} - 当值为 null/undefined/空字符串时返回的默认值（默认值：'-'）。
 * @param prefix {string} - 值存在时添加的前缀（默认值：''）。
 * @param defaultValueShowPrefix {boolean} - 默认值也添加前缀（默认值：false）。
 * @returns {string | T} - 格式化后的字符串或默认值。
 *
 * @example
 * defaultToPlus(100, '-', '¥');           // "¥100" (string)
 * defaultToPlus(null, '-', '¥');          // "-" (string)
 * defaultToPlus(undefined, 0, '¥');       // 0 (number)
 * defaultToPlus(0, '-', '¥');             // "¥0" (string)
 * defaultToPlus('test', 'N/A');           // "test" (string)
 * defaultToPlus('', 'N/A');               // "N/A" (string)
 * defaultToPlus<number>(null, 0);         // 0 (number)
 */
export const defaultToPlus = <T = string,>(
  value: any,
  defaultValue: T = '-' as T,
  prefix: string = '',
  defaultValueShowPrefix: boolean = false,
): string | T => {
  // 使用 lodash 检查值是否为 null 或 undefined，或者为空字符串（包括只有空格的字符串）
  if (isNil(value) || (typeof value === 'string' && value.trim() === '')) {
    if (defaultValueShowPrefix) {
      return `${prefix}${defaultValue}`;
    }
    return defaultValue;
  }

  // 返回带前缀的值
  return `${prefix}${value}`;
};

/**
 * 截取字符串，保留前后若干字符，中间用省略号代替
 * @param str 原字符串
 * @param front 前面保留的字符数，默认 4
 * @param back 后面保留的字符数，默认 4
 * @returns 处理后的字符串
 */
export const ellipsisString = (str: string, front: number = 4, back: number = 4): string => {
  if (!str) return '';
  if (str.length <= front + back) return str;
  return `${str.slice(0, front)}...${str.slice(-back)}`;
};

export const calcSumWidth = (columns: any[]) => {
  const sumWidth = columns
    .map(({ width = 120 }) => (isString(width) ? Number.parseInt(width, 10) : width))
    .reduce((i1, i2) => i1 + i2);
  return sumWidth;
};

// 渲染长字段
export const renderLongText = (txt?: any) => {
  const text = defaultToPlus(txt, '-');
  return text === '-' ? (
    text
  ) : (
    <Tooltip
      placement="top"
      title={text}
      styles={{
        body: {
          maxWidth: '15rem',
        },
      }}
    >
      <span className="block truncate">{text}</span>
    </Tooltip>
  );
};
