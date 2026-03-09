import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserInterface {
  tokenName: string;
  tokenValue: string;
  tokenTimeout: string;
  roleKes: string[];
  currentAuthority: string;
  name: string;
  access?:string;
  // 当前登录的账号
  id:string
}

/**
 * 用户信息
 */
// 初始状态
const initialState: Partial<UserInterface> = {};

export const userStoreInfo = createSlice({
  name: 'userInfo',
  initialState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<Partial<UserInterface>>) => {
      if (Object.keys(action.payload).length === 0) {
        return initialState; // 重置为初始状态
      }
      Object.assign(state, action.payload);
    },
    getUserInfo: (state) => state,
  },
});

// 导出 Action creators
export const { setUserInfo, getUserInfo } = userStoreInfo.actions;

// 导出 reducer
export default userStoreInfo.reducer;
