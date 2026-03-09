// Mock implementation for @yd/api-pos4plugin/services
export const getScStoreLocal = async () => {
  return {
    data: null,
    errorMessage: null,
  };
};

export interface PosDeptListItem {
  id?: string;
  name?: string;
  [key: string]: any;
}

export interface DwdPayListItem {
  id?: string;
  name?: string;
  [key: string]: any;
}
