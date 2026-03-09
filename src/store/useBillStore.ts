import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IDwdApplyPay, IDwdBill } from '@yd/api-pos4plugin/typings';

// 初始状态
const initialState: Partial<IDwdBill & IDwdApplyPay> = {};

export const useBillStore = createSlice({
  name: 'billInfo',
  initialState,
  reducers: {
    // 更新 storeInfo 数据
    setBillInfo: (state, action: PayloadAction<Partial<IDwdBill & IDwdApplyPay>>) => {
      if (Object.keys(action.payload).length === 0) {
        return initialState; // 重置为初始状态
      }
      Object.assign(state, action.payload);
    },
    // 获取 storeInfo 的方法（实际项目中很少使用此 reducer）
    getBillInfo: (state) => state,
  },
});

// 导出 Action creators
export const { setBillInfo, getBillInfo } = useBillStore.actions;

// 导出 reducer
export default useBillStore.reducer;
