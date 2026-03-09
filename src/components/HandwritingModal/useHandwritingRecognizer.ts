import { useEffect, useMemo, useState } from 'react'
import { getHandwritingRecognizer, registerHandwritingRecognizer } from './utlis'
import { ZhkRecognizer } from '@zh-keyboard/recognizer'

let recognizerInitPromise: Promise<boolean> | null = null
let recognizerInitResult: boolean | null = null
let hasTriedCpuFallback = false

const MODEL_PATH = '/models/handwrite/model.json'
const DICT_PATH = '/models/handwrite/dict.txt'

export function useHandwritingRecognizer(enableHandwriting = false) {
  const [recognizerKey, setRecognizerKey] = useState(0)
  const [recognizerInitialized, setRecognizerInitialized] = useState(
    recognizerInitResult ?? false
  )
  const [recognizerProgress, setRecognizerProgress] = useState(
    recognizerInitResult ? 100 : 0
  )
  const [recognizerLoading, setRecognizerLoading] = useState(false)
  const [recognizerError, setRecognizerError] = useState<Error | null>(null)

  const recognizer = useMemo(() => getHandwritingRecognizer(), [recognizerKey])

  useEffect(() => {
    if (!enableHandwriting) {
      setRecognizerLoading(false)
      return
    }

    if (!recognizer) {
      const error = new Error('未注册手写识别服务')
      console.warn(error.message)
      setRecognizerError(error)
      setRecognizerInitialized(false)
      setRecognizerLoading(false)
      return
    }

    if (recognizerInitResult) {
      setRecognizerInitialized(true)
      setRecognizerProgress(100)
      setRecognizerLoading(false)
      return
    }

    let cancelled = false
    setRecognizerLoading(true)
    setRecognizerError(null)

    if (!recognizerInitPromise) {
      recognizerInitPromise = recognizer
        .initialize({
          onProgress: (progress) => {
            if (!cancelled) {
              setRecognizerProgress(progress)
            }
          },
        })
        .then((ok) => {
          recognizerInitResult = ok
          if (!ok) {
            recognizerInitPromise = null
          }
          return ok
        })
        .catch((error) => {
          recognizerInitPromise = null
          throw error
        })
    }

    recognizerInitPromise
      .then((ok) => {
        if (cancelled) return
        setRecognizerInitialized(ok)
        setRecognizerProgress(100)
        setRecognizerLoading(false)
      })
      .catch((error) => {
        if (cancelled) return
        if (!hasTriedCpuFallback) {
          hasTriedCpuFallback = true
          void recognizer?.close?.()
          registerHandwritingRecognizer(
            new ZhkRecognizer({
              modelPath: MODEL_PATH,
              dictPath: DICT_PATH,
              backend: 'cpu',
            })
          )
          recognizerInitPromise = null
          recognizerInitResult = null
          setRecognizerInitialized(false)
          setRecognizerProgress(0)
          setRecognizerLoading(false)
          setRecognizerError(null)
          setRecognizerKey((prev) => prev + 1)
          return
        }
        const err = error instanceof Error ? error : new Error('初始化手写识别服务失败')
        console.error('初始化手写识别服务失败:', err)
        setRecognizerError(err)
        setRecognizerInitialized(false)
        setRecognizerLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [enableHandwriting, recognizer])

  return {
    recognizer,
    recognizerInitialized,
    recognizerProgress,
    recognizerLoading,
    recognizerError,
  }
}
