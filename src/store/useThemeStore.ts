import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DEFAULT_PRIMARY_COLOR, getThemeCssVars } from '@/util/theme';
import { CSSProperties } from 'react';

export type ThemeValue = CSSProperties;

// 初始状态，放在对象里方便拓展
interface ThemeState {
  currentTheme: ThemeValue;
}

const initialState: ThemeState = {
  currentTheme: getThemeCssVars(DEFAULT_PRIMARY_COLOR),
};

export const useThemeStore = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeValue>) => {
      state.currentTheme = action.payload;
    },
    setPrimaryColor: (state, action: PayloadAction<string>) => {
      state.currentTheme = getThemeCssVars(action.payload);
    },
  },
});

// 导出 action creators
const { setTheme: setThemeAction, setPrimaryColor } = useThemeStore.actions;

export const setTheme = (primaryColor: string, contrastTextColor?: string) =>
  setThemeAction(getThemeCssVars(primaryColor, { contrastTextColor }));
export { setPrimaryColor };

// 导出 reducer
export default useThemeStore.reducer;
