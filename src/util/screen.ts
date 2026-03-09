// @ts-ignore
import { theme } from '../../tailwind.config';
import { PublicOperationBtn } from '@/typings/PublicOperationBtn';
import { getCookie } from '@yd/api-common/utils';
import { usePermissionModal } from '@/hooks/permission/usePermissionModal';

const rawScreens = theme?.screens as Record<string, string>;
if (!rawScreens) {
  throw new Error('screens 配置不存在，请检查 tailwind.config.ts');
}

// 数值化 screens
export const screens = Object.fromEntries(
  Object.entries(rawScreens).map(([key, value]) => [key, parseInt(value, 10)]),
) as Record<string, number>;

export type BreakpointKey = keyof typeof screens;

/** 根据宽度计算当前 screen key */
export const getCurrentScreen = (width: number): BreakpointKey => {
  const entries = Object.entries(screens) as [BreakpointKey, number][];
  let result: BreakpointKey = 'xs'; // fallback，确保有默认值
  for (const [key, value] of entries) {
    if (width >= value) {
      result = key;
    } else {
      break;
    }
  }
  return result;
};

/** 获取当前 dataIndex 的列宽 */
export const getColumnWidth = (
  dataIndex: string,
  columnWidthMap: Record<string, Record<string, number | string>>,
): number | string | undefined => {
  const currentScreen = getCurrentScreen(window.innerWidth);

  const widths = columnWidthMap[dataIndex];
  if (!widths) return undefined;

  return (
    widths[currentScreen] ??
    widths[
      Object.keys(widths)
        .reverse()
        .find((key) => screens[key] && screens[key] <= screens[currentScreen])!
    ] ??
    'auto'
  );
};
