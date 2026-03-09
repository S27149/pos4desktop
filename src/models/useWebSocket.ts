import { useEffect, useRef, useState } from 'react';
import { ElectronUtil } from '@/util/electronUtil';
import { ISysWebSocketMsgType } from '@/typings/ISysWebSocketMsgType';
import { isEmpty } from 'lodash-es';

export type MessageListener = (message: { type: ISysWebSocketMsgType }) => void;

export default () => {
  const wsSocket = useRef<WebSocket | null>(null); // WebSocket 实例
  const wsTimer = useRef<NodeJS.Timeout | null>(null); // 定时器
  const [wsIsConnected, setWsIsConnected] = useState(false); // WebSocket 连接状态
  const wsListeners = useRef<Map<string, MessageListener>>(new Map()); // WebSocket 消息监听器集合

  const removeWsMessageListener = (key: string) => {
    wsListeners.current.delete(key);
  };

  const addWsMessageListener = (listener: MessageListener) => {
    const key = window.location.pathname; // 使用路径作为监听器的唯一标识
    wsListeners.current.set(key, listener);
  };

  const connectWebSocket = async () => {
    const readyState = wsSocket.current?.readyState;
    if (readyState === WebSocket.OPEN || readyState === WebSocket.CONNECTING) {
      return;
    }

    let serverIp = await ElectronUtil.getConfig('apiServerIp');
    if (isEmpty(serverIp)) {
      serverIp = '127.0.0.1';
    }
    const { uuid } = await ElectronUtil.device();

    wsSocket.current = new WebSocket(`ws://${serverIp}:9180/api/ws/${uuid}`);

    wsSocket.current.onopen = () => {
      console.log('WebSocket 连接成功');
      setWsIsConnected(true);
    };

    wsSocket.current.onmessage = (e) => {
      console.log('收到 WebSocket 消息:', e.data);
      wsListeners.current.forEach((listener) => {
        try {
          const message = JSON.parse(e.data); // 假设消息是 JSON 格式
          listener(message);
        } catch (error) {
          console.error('消息解析错误:', error);
        }
      });
    };

    wsSocket.current.onclose = () => {
      console.warn('WebSocket 连接关闭，清理监听器并尝试重连...');
      setWsIsConnected(false);
      wsListeners.current.clear(); // 清理所有监听器
      connectWebSocket(); // 自动重连
    };

    wsSocket.current.onerror = (e) => {
      console.error('WebSocket 连接错误:', e);
      setWsIsConnected(false);
    };
  };

  useEffect(() => {
    connectWebSocket().then(() => {
      wsTimer.current = setInterval(() => connectWebSocket(), 10000);
    });
    return () => {
      if (wsTimer.current) clearInterval(wsTimer.current);
      wsSocket.current?.close(); // 页面卸载时关闭 WebSocket
      wsListeners.current.clear(); // 页面卸载时清理所有监听器
    };
  }, []);

  return {
    removeWsMessageListener,
    addWsMessageListener,
    wsIsConnected,
  };
};
