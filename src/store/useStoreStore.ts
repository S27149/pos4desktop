import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IScStore } from '@yd/api-pos4plugin/typings';

// 初始状态
const initialState: Partial<IScStore> = {};

export const useStoreStore = createSlice({
  name: 'storeInfo',
  initialState,
  reducers: {
    // 更新 storeInfo 数据
    setStoreInfo: (state, action: PayloadAction<Partial<IScStore>>) => {
      if (Object.keys(action.payload).length === 0) {
        return initialState; // 重置为初始状态
      }
      Object.assign(state, action.payload);
    },
    // 获取 storeInfo 的方法（实际项目中很少使用此 reducer）
    getStoreInfo: (state) => state,
  },
});

// 导出 Action creators
export const { setStoreInfo, getStoreInfo } = useStoreStore.actions;

// 导出 reducer
export default useStoreStore.reducer;
