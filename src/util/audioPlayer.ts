/**
 * 创建一个音频播放器队列对象
 * 支持多个音频依次播放，每个音频可以播放指定次数
 * 音频队列串行执行，保证同一时刻只播放一个音频
 */
export const audioPlayer = () => {
  // 定义音频播放任务的类型，每个任务包含音频地址和播放次数
  type AudioTask = { src: string; count: number };

  // 音频播放任务队列，按顺序存放待播放的音频任务
  let queue: AudioTask[] = [];

  // 是否正在处理队列，避免重复调用 processQueue
  let isProcessing = false;

  // 当前正在播放的 Audio 实例对象
  let currentAudio: HTMLAudioElement | null = null;

  /**
   * 异步处理音频播放队列
   * 顺序取出队列中的音频任务，依次播放
   */
  const processQueue = async () => {
    // 如果正在播放或队列为空，直接返回，防止重复触发
    if (isProcessing || queue.length === 0) return;

    // 标记当前队列正在处理中
    isProcessing = true;

    // 循环处理队列中的所有任务
    while (queue.length > 0) {
      const task = queue.shift()!; // 取出队列中的第一个任务
      await playAudioTimes(task.src, task.count); // 播放该音频指定次数，等播放完再处理下一个
    }

    // 队列播放完毕，重置标记
    isProcessing = false;
  };

  /**
   * 播放指定音频指定次数
   * @param src 音频文件地址
   * @param count 播放次数
   * @returns Promise 播放完成后 resolve，异常时 reject
   */
  const playAudioTimes = (src: string, count: number) => {
    return new Promise<void>((resolve, reject) => {
      let playCount = 0; // 当前已播放次数

      try {
        const audio = new Audio(src);
        audio.preload = 'auto';
        currentAudio = audio;

        const onEnded = async () => {
          playCount++;
          if (playCount < count) {
            try {
              audio.currentTime = 0;
              await audio.play();
            } catch (err) {
              audio.removeEventListener('ended', onEnded);
              reject(new Error(`第 ${playCount + 1} 次播放失败: ${String(err)}`));
            }
          } else {
            audio.removeEventListener('ended', onEnded);
            resolve();
          }
        };

        audio.addEventListener('ended', onEnded);

        // 尝试首次播放
        audio.play().catch((err) => {
          audio.removeEventListener('ended', onEnded);
          reject(new Error(`初次播放失败: ${String(err)}`));
        });
      } catch (err) {
        reject(new Error(`创建音频失败: ${String(err)}`));
      }
    });
  };

  // 返回音频播放器队列对象，暴露对外操作方法
  return {
    /**
     * 添加音频播放任务到队列
     * @param src 音频地址
     * @param count 播放次数
     */
    add: (src: string, count: number) => {
      console.log(src, count);
      queue.push({ src, count }); // 加入任务队列
      processQueue(); // 尝试启动队列处理
    },

    /**
     * 停止当前音频播放，并清空所有队列
     */
    stop: () => {
      // 如果有音频在播放，停止播放并重置
      if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
      }
      // 清空队列和播放状态
      queue = [];
      isProcessing = false;
    },

    /**
     * 设置当前正在播放音频的音量
     * @param volume 音量值，范围 0.0 - 1.0
     */
    setVolume: (volume: number) => {
      if (currentAudio) {
        currentAudio.volume = volume;
      }
    },
  };
};

let playerInstance: ReturnType<typeof audioPlayer> | null = null;

export const getAudioPlayer = () => {
  if (!playerInstance) {
    playerInstance = audioPlayer();
  }
  return playerInstance;
};
