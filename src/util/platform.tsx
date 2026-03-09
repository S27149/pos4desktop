import Eleme from '@/components/Svg/platform/Eleme';
import Meituan from '@/components/Svg/platform/Meituan';
import Douyin from '@/components/Svg/platform/Douyin';
import Wechat from '@/components/Svg/platform/Wechat';
import JD from '@/components/Svg/platform/JD';
import React from 'react';

/**
 * 获取平台图标
 * @param name
 */
export const getPlatformIcon = (name: string) => {
  const iconMap: Record<string, React.ReactNode> = {
    京东: <JD />,
    微信: <Wechat />,
    抖音: <Douyin />,
    美团: <Meituan />,
    饿了么: <Eleme />,
  };

  const matchedKey = Object.keys(iconMap).find((key) => name?.includes(key));

  return matchedKey ? iconMap[matchedKey] : iconMap['微信'];
};
