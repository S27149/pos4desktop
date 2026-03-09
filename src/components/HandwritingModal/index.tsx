/**
 * 手写板弹窗组件
 * 使用 @zh-keyboard/recognizer 进行离线手写汉字识别
 */

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Modal, Input, Button, Spin } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { CanvasDrawer, getPinyinEngine, registerPinyinEngine } from '@zh-keyboard/core';
import type { HandwritingModalProps } from './types';
import { useHandwritingRecognizer } from './useHandwritingRecognizer';
import ZhKeyboard from '@zh-keyboard/react';
import '@zh-keyboard/react/style.css';
import { RimePinyinEngine } from '@zh-keyboard/pinyin';

const HandwritingModal: React.FC<HandwritingModalProps> = ({
  open,
  onCancel,
  onConfirm,
  defaultValue = '',
  title,
  placeholder = '请输入菜品',
  maxLength,
  width = '80vw',
  candidateCount = 10,
  zIndex,
}) => {
  // 输入的文字
  const [inputText, setInputText] = useState(defaultValue);
  // Canvas ref
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // 容器 ref
  const containerRef = useRef<HTMLDivElement>(null);
  // CanvasDrawer 实例
  const drawerRef = useRef<CanvasDrawer | null>(null);
  // 识别状态
  const {
    recognizer,
    recognizerInitialized: initialized,
    recognizerProgress,
    recognizerLoading: loading,
    recognizerError: error,
  } = useHandwritingRecognizer(open);
  // 候选字列表
  const [candidates, setCandidates] = useState<string[]>([]);
  // 识别器引用
  const recognizerRef = useRef<typeof recognizer | null>(null);
  const recognizerInitializedRef = useRef(false);
  // 容器尺寸
  const [containerSize, setContainerSize] = useState<{ width: number; height: number } | null>(
    null,
  );
  // 是否正在识别
  const isRecognizingRef = useRef(false);
  const isDrawingRef = useRef(false);
  const pendingRecognizeRef = useRef(false);
  const recognizeTimerRef = useRef<number | null>(null);
  const idleCallbackRef = useRef<number | null>(null);
  const scheduleIdleRecognizeRef = useRef<() => void>(() => {});
  const strokeVersionRef = useRef(0);
  const lastStrokeTimeRef = useRef(0);
  const isLowEndDevice = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    const cores = navigator.hardwareConcurrency ?? 4;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
    return cores <= 4 || memory <= 4;
  }, []);
  const RECOGNIZE_DEBOUNCE_MS = isLowEndDevice ? 600 : 200;
  const RECOGNIZE_IDLE_TIMEOUT_MS = isLowEndDevice ? 1600 : 700;

  const clearIdleCallback = useCallback(() => {
    if (idleCallbackRef.current === null) return;
    const id = idleCallbackRef.current;
    idleCallbackRef.current = null;
    const cancelIdle = (window as Window & { cancelIdleCallback?: (id: number) => void })
      .cancelIdleCallback;
    if (typeof cancelIdle === 'function') {
      cancelIdle(id);
    } else {
      window.clearTimeout(id);
    }
  }, []);

  const clearRecognizeTimer = useCallback(() => {
    if (recognizeTimerRef.current === null) return;
    window.clearTimeout(recognizeTimerRef.current);
    recognizeTimerRef.current = null;
  }, []);

  useEffect(() => {
    recognizerRef.current = recognizer ?? null;
  }, [recognizer]);

  useEffect(() => {
    recognizerInitializedRef.current = initialized;
  }, [initialized]);

  const runRecognize = useCallback(async () => {
    const drawer = drawerRef.current;
    const recognizer = recognizerRef.current;

    if (!drawer || !recognizer || !recognizerInitializedRef.current) return;
    if (isDrawingRef.current) return;
    if (isRecognizingRef.current) return;

    const strokeData = drawer.getStrokeData();
    if (strokeData.length === 0) {
      return;
    }

    const strokeVersion = strokeVersionRef.current;
    isRecognizingRef.current = true;

    try {
      const results = await recognizer.recognize(strokeData as any);
      if (strokeVersion === strokeVersionRef.current && !isDrawingRef.current) {
        setCandidates(results.slice(0, candidateCount));
      }
    } catch (err) {
      console.error('识别失败:', err);
    } finally {
      isRecognizingRef.current = false;
      if (pendingRecognizeRef.current) {
        pendingRecognizeRef.current = false;
        const elapsed = Date.now() - lastStrokeTimeRef.current;
        const delay = Math.max(RECOGNIZE_DEBOUNCE_MS - elapsed, 0);
        clearRecognizeTimer();
        recognizeTimerRef.current = window.setTimeout(() => {
          recognizeTimerRef.current = null;
          scheduleIdleRecognizeRef.current();
        }, delay);
      }
    }
  }, [candidateCount, RECOGNIZE_DEBOUNCE_MS, clearRecognizeTimer]);

  const scheduleIdleRecognize = useCallback(() => {
    clearIdleCallback();
    const requestIdle = (
      window as Window & {
        requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number;
      }
    ).requestIdleCallback;
    if (typeof requestIdle === 'function') {
      idleCallbackRef.current = requestIdle(
        () => {
          idleCallbackRef.current = null;
          runRecognize();
        },
        { timeout: RECOGNIZE_IDLE_TIMEOUT_MS },
      );
      return;
    }
    idleCallbackRef.current = window.setTimeout(() => {
      idleCallbackRef.current = null;
      runRecognize();
    }, 0);
  }, [clearIdleCallback, runRecognize, RECOGNIZE_IDLE_TIMEOUT_MS]);

  useEffect(() => {
    scheduleIdleRecognizeRef.current = scheduleIdleRecognize;
  }, [scheduleIdleRecognize]);

  const scheduleRecognize = useCallback(() => {
    lastStrokeTimeRef.current = Date.now();
    isDrawingRef.current = false;

    clearRecognizeTimer();
    clearIdleCallback();

    if (isRecognizingRef.current) {
      pendingRecognizeRef.current = true;
      return;
    }

    // 在用户短暂停顿后再识别，避免多次笔画连发时阻塞输入
    recognizeTimerRef.current = window.setTimeout(() => {
      recognizeTimerRef.current = null;
      scheduleIdleRecognize();
    }, RECOGNIZE_DEBOUNCE_MS);
  }, [clearIdleCallback, clearRecognizeTimer, scheduleIdleRecognize, RECOGNIZE_DEBOUNCE_MS]);

  useEffect(() => {
    return () => {
      clearRecognizeTimer();
      clearIdleCallback();
    };
  }, [clearIdleCallback, clearRecognizeTimer]);

  // 监听容器尺寸
  useEffect(() => {
    if (!open || !containerRef.current) return;

    const container = containerRef.current;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          setContainerSize({ width, height });
        }
      }
    });

    observer.observe(container);

    return () => {
      observer.disconnect();
      setContainerSize(null);
    };
  }, [open]);

  // 初始化 CanvasDrawer
  useEffect(() => {
    if (!open || !containerSize || !canvasRef.current || !initialized) return;

    const canvas = canvasRef.current;

    // 设置 canvas 实际像素尺寸
    canvas.width = containerSize.width;
    canvas.height = containerSize.height;

    // 创建 CanvasDrawer 实例
    const drawer = new CanvasDrawer(canvas, {
      onDrawEnd: scheduleRecognize,
      clearDelay: 2147483647, // 禁用自动清除（设置为最大 32 位整数）
    });

    // 禁用网格虚线
    drawer.drawGrid = () => {};
    drawer.clearCanvas();

    // 重写 startDrawing 方法以设置自定义笔画粗细和颜色
    const originalStartDrawing = drawer.startDrawing.bind(drawer);
    drawer.startDrawing = function (offsetX: number, offsetY: number) {
      isDrawingRef.current = true;
      strokeVersionRef.current += 1;
      lastStrokeTimeRef.current = Date.now();
      pendingRecognizeRef.current = false;
      clearRecognizeTimer();
      clearIdleCallback();
      originalStartDrawing(offsetX, offsetY);
      const ctx = this.getContext();
      ctx.lineWidth = 12; // 自定义笔画粗细
      ctx.strokeStyle = '#FFFFFF'; // 白色笔画
    };

    drawerRef.current = drawer;

    return () => {
      drawer.destroy();
      drawerRef.current = null;
    };
  }, [open, containerSize, initialized, scheduleRecognize, clearIdleCallback, clearRecognizeTimer]);

  // 弹窗打开时重置状态
  useEffect(() => {
    if (!open) {
      pendingRecognizeRef.current = false;
      clearRecognizeTimer();
      clearIdleCallback();
      return;
    }

    // 调试：检查拼音引擎是否已注册
    const engine = getPinyinEngine();
    console.log('🔍 检查拼音引擎:', engine);

    setInputText(defaultValue);
    setCandidates([]);
    pendingRecognizeRef.current = false;
    clearRecognizeTimer();
    clearIdleCallback();
  }, [open, defaultValue, clearIdleCallback, clearRecognizeTimer]);

  // 选择候选字
  const handleSelectCandidate = (char: string) => {
    if (maxLength && inputText.length >= maxLength) return;
    setInputText((prev) => prev + char);
    // 清除画布
    if (drawerRef.current) {
      drawerRef.current.clearCanvas();
    }
    setCandidates([]);
  };

  // 重写（清除画布）
  const handleRewrite = () => {
    if (drawerRef.current) {
      drawerRef.current.clearCanvas();
    }
    setCandidates([]);
  };

  // 删除输入的最后一个字
  const handleDeleteChar = () => {
    setInputText((prev) => prev.slice(0, -1));
  };

  // 确认输入
  const handleConfirm = () => {
    // 去除控制字符（如 \r、\n 等）
    const cleanedText = inputText.replace(/[\r\n]/g, '');
    onConfirm(cleanedText);
  };

  // 取消
  const handleCancel = () => {
    onCancel();
  };

  const progressPercent =
    recognizerProgress <= 1 ? Math.round(recognizerProgress * 100) : Math.round(recognizerProgress);

  return (
    <Modal
      open={open}
      maskClosable={false}
      closable={false}
      footer={null}
      width={width}
      zIndex={zIndex}
      onCancel={handleCancel}
      style={{
        top: '0',
      }}
      styles={{
        body: {
          background: 'transparent',
        },
        content: {
          padding: 0,
        },
      }}
    >
      <div className="w-full bg-white rounded-lg p-4">
        {/* 标题栏 */}
        {title && (
          <header className="flex items-center justify-between mb-4">
            <div className="text-base font-bold text-primary-text">{title}</div>
            <div onClick={handleCancel} className="cursor-pointer">
              <CloseOutlined style={{ color: '#B8B8B8', fontSize: '1rem' }} />
            </div>
          </header>
        )}

        {/* 手写板区域 */}
        <div
          ref={containerRef}
          className="w-full rounded-lg mb-4 relative overflow-hidden touch-none select-none"
          style={{
            height: `50vh`,
            backgroundColor: '#333252',
          }}
        >
          {/* 加载状态 */}
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 z-10">
              <Spin
                tip={
                  recognizerProgress > 0 ? `加载识别引擎 ${progressPercent}%...` : '加载识别引擎...'
                }
              />
            </div>
          )}

          {/* 错误状态 */}
          {error && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 z-10">
              <span className="text-red-500">加载失败: {error.message}</span>
            </div>
          )}

          {/* 提示文字 */}
          {candidates.length === 0 && initialized && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-gray-400 opacity-50 text-6xl select-none">手写区域</span>
            </div>
          )}

          {/* Canvas 画布 */}
          {containerSize && (
            <canvas
              ref={canvasRef}
              className="absolute inset-0 cursor-crosshair block touch-none"
              style={{ width: '100%', height: '100%' }}
            />
          )}
        </div>

        {/* 候选字按钮栏 */}
        <div className="grid gap-2 grid-cols-[repeat(10,_1fr)_auto] mb-4">
          {/* 候选字按钮 */}
          {Array.from({ length: candidateCount }).map((_, index) => {
            const char = candidates[index];
            return (
              <div
                key={index}
                className={`h-14 rounded flex items-center justify-center text-xl font-medium transition-all select-none
                  ${
                    char
                      ? 'bg-[#6B72B6] text-white cursor-pointer hover:opacity-85 hover:scale-[1.02] active:scale-[0.98]'
                      : 'bg-[#E4E4E4] text-[#999999] cursor-default'
                  }`}
                onClick={() => char && handleSelectCandidate(char)}
              >
                {char || '-'}
              </div>
            );
          })}

          {/* 重写按钮 */}
          <Button
            type={`primary`}
            className=" font-medium rounded flex items-center justify-center text-lg  h-auto border-none"
            onClick={handleRewrite}
          >
            重写/清除
          </Button>
        </div>

        {/* 输入框与操作按钮 */}
        <div className=" gap-2 grid grid-cols-8">
          <Input
            placeholder={placeholder}
            className="col-span-5 bg-[#E4E4E4] text-primary-text text-lg"
            value={inputText}
            variant="borderless"
            size={`large`}
            allowClear
            maxLength={maxLength}
            onChange={(e) => setInputText(e.target.value)}
            onPressEnter={handleConfirm}
          />
          <Button className={`h-auto`} onClick={handleDeleteChar} disabled={!inputText}>
            退格
          </Button>
          <Button className={`h-auto`} onClick={handleCancel}>
            取消
          </Button>
          <Button className={`h-auto`} type="primary" onClick={handleConfirm}>
            确定
          </Button>
        </div>

        <div style={{ height: '300px', width: '100%' }}>
          <ZhKeyboard
            position="static"
            defaultMode="zh"
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </div>
    </Modal>
  );
};

export default HandwritingModal;
