// Mock implementation for @yd/api-pos4plugin/services/electron
export const isElectron = (): boolean => {
  return !!(
    typeof window !== 'undefined' &&
    window.process &&
    window.process.type === 'renderer'
  );
};
