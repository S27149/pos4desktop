import React, { useEffect } from 'react';
import MinimizeSvg from '@/components/Svg/minimize';
import getCurrentTime from '@yd/api-common/hooks/useCurrentTime';
import { ISysWebSocketMsgType } from '@/typings/ISysWebSocketMsgType';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { useModel } from '@umijs/max';
import { AppModeStyleMap } from '@/models/useAppMode';
import { UUIDUtils } from '@/util/uuidUtils';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { ElectronUtil } from '@/util/electronUtil';
import { serverIp } from '@/util';
import dayjs from 'dayjs';

interface Props {}

const SaasFooter: React.FC<Props> = ({}) => {
  // 引入 websocket
  const { wsIsConnected, addWsMessageListener, removeWsMessageListener } = useModel('useWebSocket');
  const { mode } = useModel('useAppMode');

  const currentTime = getCurrentTime({
    showWeekday: true,
    showDate: true,
    showSeconds: true,
    order: ['date', 'time', 'weekday'],
  });

  // 用户信息
  const userInfo = useSelector((state: RootState) => state.useUserStore);

  // 网络状态
  const { networkStatusData, updateNetwork } = useNetworkStatus();

  // 获取 ws 信息
  const getWsMessage = async (message: { type: ISysWebSocketMsgType }) => {
    if (!wsIsConnected) return;
    if (message.type === 'RefreshNetwork') {
      updateNetwork();
    }
    // if (message.type === 'RefreshTable') {
    //   await onUpdatePage();
    // }
  };
  useEffect(() => {
    // 添加 WebSocket 消息监听器
    addWsMessageListener(getWsMessage);

    // ✅ 每 15 秒轮询刷新
    const intervalId = setInterval(() => {
      getWsMessage({ type: 'RefreshNetwork' });
    }, 15000);

    // 清理函数：卸载监听器 + 清除定时器
    return () => {
      removeWsMessageListener(window.location.pathname);
      clearInterval(intervalId);
    };
  }, [addWsMessageListener, removeWsMessageListener]);

  // 底部按钮数据
  const footerInfo = [
    ...(currentTime ? [currentTime] : []), // 如果 currentTime 存在，加入数组
    ...(userInfo?.name ? [userInfo.name] : []), // 如果 userInfo?.name 存在，加入数组
    ...(networkStatusData?.mealName ? [`班次：${networkStatusData?.mealName}`] : []), // 如果 meal 存在，加入数组
    ...(networkStatusData?.reportDate
      ? [`营业日期：${dayjs(networkStatusData?.reportDate)?.format('YYYY-MM-DD')}`]
      : []), // 如果 meal 存在，加入数组
    // ...(currentTblArea?.name ? [`【${currentTblArea.name}】共${tableList.length}台`] : []), // 如果 currentTblArea?.name 存在，加入数组
    ...(networkStatusData?.appVer ? [`版本号：${networkStatusData?.appVer}`] : []), // 版本号
    ...(UUIDUtils.getUUID() ? [`设备号：${UUIDUtils.getUUID()}`] : []), // 设备号
    ...[serverIp() && `${serverIp()}`], // 设备号
    // ...(UUIDUtils.getUUID() ? [`设备号：${UUIDUtils.getUUID()}`] : []), // 设备号
  ];

  // 键盘图标 SVG
  const KeyboardIcon: React.FC<{ size?: number }> = ({ size = 28 }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
      <path d="M6 8h.001" />
      <path d="M10 8h.001" />
      <path d="M14 8h.001" />
      <path d="M18 8h.001" />
      <path d="M8 12h.001" />
      <path d="M12 12h.001" />
      <path d="M16 12h.001" />
      <path d="M7 16h10" />
    </svg>
  );

  return (
    <>
      <footer
        className={`text-white p-2 text-sm flex items-center bg-transparent relative`}
        style={{ ...AppModeStyleMap[mode], borderTop: '1px solid #ffffff ' }}
      >
        <div className={`flex-1 flex items-center`}>
          {footerInfo.map((item, index) => (
            <div className={`relative flex items-center`} key={index}>
              <div
                style={{
                  padding:
                    index === 0
                      ? '0 1vw 0 0'
                      : index === footerInfo.length - 1
                      ? '0 0 0 1vw '
                      : '0 1vw',
                }}
              >
                {item}
              </div>
              {index !== footerInfo.length - 1 && <div>｜</div>}
            </div>
          ))}
        </div>
        <div className={`flex gap-4`}>
          {/*<div className={`cursor-pointer center`} onClick={() => ElectronUtil.openSoftKeyboard()}>*/}
          {/*  <KeyboardIcon size={24}/>*/}
          {/*</div>*/}
          <div className={`cursor-pointer`}>
            <MinimizeSvg color={`#008823`} size={`1.325rem`} />
          </div>
        </div>
      </footer>
    </>
  );
};

export default SaasFooter;
