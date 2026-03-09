import dayjs, { Dayjs } from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import duration from 'dayjs/plugin/duration';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import 'dayjs/locale/zh-cn';

// 设置全局中文语言环境
dayjs.locale('zh-cn');

dayjs.extend(relativeTime);
dayjs.extend(duration);
dayjs.extend(isSameOrAfter);

/**
 * 智能日期格式化配置项
 */
export interface FormatSmartDateTimeOptions {
  /**
   * 需要格式化的日期值，支持字符串、Date 实例或 dayjs 对象
   * @example '2025-06-23 10:00:00'
   */
  date: string | Date | Dayjs;

  /**
   * 自定义格式化字符串，默认 'YYYY-MM-DD HH:mm:ss'
   * 当不在动态显示范围内时使用
   * @example 'MM/DD HH:mm'
   */
  format?: string;

  /**
   * 是否始终显示年份，默认 false。
   * 如果为 false 且是今年，则会移除格式中的年份部分。
   */
  alwaysShowYear?: boolean;

  /**
   * 是否启用动态时间显示，默认 false。
   * 开启后，按如下逻辑显示：
   * - 1 分钟内 → 刚刚
   * - 1 小时内 → N 分钟前
   * - 24 小时内 → N 小时 N 分钟前
   * - 30 天内 → N 天前
   * 超过 30 天，使用 format 规则。
   */
  dynamicDisplay?: boolean;
}

/**
 * 智能日期格式化方法
 *
 * 根据配置自动判断是否显示“刚刚”、“几分钟前”等动态信息，
 * 同时支持同年隐藏年份的格式化。
 *
 * @param options 格式化配置项
 * @returns 格式化后的时间字符串，如果日期无效，返回 "-"
 *
 * @example
 * formatSmartDateTime({ date: '2025-06-23 10:00:00' })
 * // 返回 "刚刚"、"5 分钟前"、"06-23 10:00:00" 之类的字符串
 */
export function formatSmartDateTime(options: FormatSmartDateTimeOptions): string {
  const {
    date,
    format = 'YYYY-MM-DD HH:mm:ss',
    alwaysShowYear = false,
    dynamicDisplay = false,
  } = options;

  const now = dayjs();
  const target = dayjs(date);

  if (!target.isValid()) return '-';

  const diffSeconds = now.diff(target, 'second');
  const diffMinutes = now.diff(target, 'minute');
  const diffHours = now.diff(target, 'hour');
  const diffDays = now.diff(target, 'day');

  if (dynamicDisplay) {
    if (diffSeconds < 60) {
      return '刚刚';
    } else if (diffMinutes < 60) {
      return `${diffMinutes} 分钟前`;
    } else if (diffHours < 24) {
      const remainMinutes = now.diff(target.add(diffHours, 'hour'), 'minute');
      return `${diffHours} 小时 ${remainMinutes} 分钟前`;
    } else if (diffDays < 30) {
      return `${diffDays} 天前`;
    }
  }

  const isThisYear = target.isSame(now, 'year');

  let finalFormat = format;
  if (isThisYear && !alwaysShowYear) {
    finalFormat = format.replace(/Y{2,4}[\/\-年]?/g, ''); // 去掉年份及连接符
  }

  return target.format(finalFormat);
}


/**
 * 时间工具类
 */
export class DateTimeUtil {
  /**
   * 格式化时间差
   * 功能：
   * - 传入一个时间字符串
   * - 自动与当前时间进行对比（无需区分过去 / 未来）
   * - 输出紧凑型中文时间差（无空格）
   *
   * 使用场景：
   * - 订单下单时间
   * - 履约耗时
   * - 到期时间 / 倒计时
   * - 后台列表时间展示
   *
   * 示例：
   * - 10分钟
   * - 2小时15分钟
   * - 3天4小时12分钟
   * - 1周2天3小时5分钟
   * @param timeStr 目标时间字符串，例如：'2025-12-25 10:39:04'
   * @param format 时间字符串的格式，默认：'YYYY-MM-DD HH:mm:ss'
   *
   * @returns 中文时间差字符串（无空格）
   *          若 timeStr 非法，返回空字符串
   */
  static formatDiff(
    timeStr: string,
    format = 'YYYY-MM-DD HH:mm:ss'
  ): string {
    // 将目标时间按指定格式解析为 dayjs 对象
    const target = dayjs(timeStr, format);
    // 当前时间
    const now = dayjs();

    // 非法时间直接兜底
    if (!target.isValid()) return '';

    /**
     * 计算时间差（分钟）
     * - 自动判断过去 / 未来
     * - 使用绝对值，统一转为正数
     */
    let diffMinutes = Math.abs(now.diff(target, 'minute'));

    // ===== 时间单位（全部统一为“分钟”） =====
    const MINUTE = 1;
    const HOUR = 60 * MINUTE;
    const DAY = 24 * HOUR;
    const WEEK = 7 * DAY;
    /**
     * 业务月、业务年
     * - 月按 30 天
     * - 年按 365 天
     * 说明：避免自然月不等带来的复杂性
     */
    const MONTH = 30 * DAY;
    const YEAR = 365 * DAY;

    // ===== 逐级拆分时间 =====

    // 年
    const years = Math.floor(diffMinutes / YEAR);
    diffMinutes %= YEAR;

    // 月
    const months = Math.floor(diffMinutes / MONTH);
    diffMinutes %= MONTH;

    // 周
    const weeks = Math.floor(diffMinutes / WEEK);
    diffMinutes %= WEEK;

    // 天
    const days = Math.floor(diffMinutes / DAY);
    diffMinutes %= DAY;

    // 小时
    const hours = Math.floor(diffMinutes / HOUR);
    diffMinutes %= HOUR;

    // 分钟（剩余）
    const minutes = diffMinutes;

    /**
     * ===== 按最大时间单位决定展示层级 =====
     *
     * 规则说明：
     * - 小于 1 小时：只显示分钟
     * - 小于 1 天：显示小时 + 分钟
     * - 小于 1 周：显示天 + 小时 + 分钟
     * - 小于 1 月：显示周 + 天 + 小时 + 分钟
     * - 小于 1 年：显示月 + 天 + 小时 + 分钟
     * - 大于等于 1 年：显示年 + 月 + 天 + 小时 + 分钟
     *
     * 输出格式：
     * - 紧凑型中文
     * - 不包含空格
     */

    // < 1 小时
    if (years === 0 && months === 0 && weeks === 0 && days === 0 && hours === 0) {
      return `${minutes}分钟`;
    }

    // < 1 天
    if (years === 0 && months === 0 && weeks === 0 && days === 0) {
      return `${hours}小时${minutes}分钟`;
    }

    // < 1 周
    if (years === 0 && months === 0 && weeks === 0) {
      return `${days}天${hours}小时${minutes}分钟`;
    }

    // < 1 月
    if (years === 0 && months === 0) {
      return `${weeks}周${days}天${hours}小时${minutes}分钟`;
    }

    // < 1 年
    if (years === 0) {
      return `${months}月${days}天${hours}小时${minutes}分钟`;
    }

    // >= 1 年
    return `${years}年${months}月${days}天${hours}小时${minutes}分钟`;
  }
}
