import { DeptTypeEnum, FoodMakingStatusEnum } from '@yd/api-pos4plugin/enums';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PosDeptListItem } from '@yd/api-pos4plugin/services';

/**
 * COOK - 制作
 * PRN - 传菜/出品
 * SIDE - 配菜
 */
export type KDSAppMode = 'COOK' | 'PRN' | 'SIDE';

// 映射类型
export const KDSAppModeMap: Record<
  KDSAppMode,
  {
    label: string;
    type: DeptTypeEnum;
    foodMakingStatus: {
      // 进行中
      doing: FoodMakingStatusEnum;
      // 完成
      done: FoodMakingStatusEnum;
    };
  }
> = {
  SIDE: {
    label: '配菜',
    type: 'FOR_PREPARATION',
    foodMakingStatus: {
      doing: 'SIDING',
      done: 'COOKING',
    },
  },
  PRN: {
    label: '传菜',
    type: 'FOR_PRN',
    foodMakingStatus: {
      doing: 'SERVING',
      done: 'COMPLETED',
    },
  },
  COOK: {
    label: '制作',
    type: 'FOR_COOK',
    foodMakingStatus: {
      doing: 'COOKING',
      done: 'SERVING',
    },
  },
};

// 多部门状态接口
export interface KDSAppState {
  mode: KDSAppMode;
  type: DeptTypeEnum;
  // 选中的部门列表（支持多选）
  selectedDepts: Array<PosDeptListItem & { mode: KDSAppMode }>;
}

// 初始状态
const initialState: KDSAppState = {
  mode: 'SIDE',
  type: KDSAppModeMap['SIDE'].type,
  selectedDepts: [],
};

export const useKDSAppStore = createSlice({
  name: 'KDSAppMode',
  initialState,
  reducers: {
    // 更新 KDS 模式数据（支持多部门选择）
    setKDSAppMode: (
      state,
      action: PayloadAction<{
        mode: KDSAppMode;
        selectedDepts: Array<PosDeptListItem & { mode: KDSAppMode }>;
      }>,
    ) => {
      if (!action.payload || Object.keys(action.payload).length === 0) {
        return initialState; // 重置为初始状态
      }
      state.mode = action.payload.mode;
      state.type = KDSAppModeMap[action.payload.mode].type;
      state.selectedDepts = action.payload.selectedDepts;
    },
    // 获取 KDS 模式的方法
    getKDSAppMode: (state) => state,
    // 重置状态
    resetKDSAppMode: () => initialState,
  },
});

// 导出 Action creators
export const { setKDSAppMode, getKDSAppMode, resetKDSAppMode } = useKDSAppStore.actions;

// 导出 reducer
export default useKDSAppStore.reducer;
