// Mock enums for @yd/api-pos4plugin/enums
export enum DeptTypeEnum {
  KITCHEN = 'KITCHEN',
  BAR = 'BAR',
  OTHER = 'OTHER',
}

export enum FoodMakingStatusEnum {
  PENDING = 'PENDING',
  MAKING = 'MAKING',
  DONE = 'DONE',
}

export enum DishPriceSpecialTypeEnum {
  NORMAL = 'NORMAL',
  SPECIAL = 'SPECIAL',
}

export enum FoodStatusEnum {
  NORMAL = 'NORMAL',
  CANCELLED = 'CANCELLED',
}

export enum RefundStateEnum {
  NONE = 'NONE',
  PARTIAL = 'PARTIAL',
  FULL = 'FULL',
}

export enum OrderStatusEnum {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  COMPLETED = 'COMPLETED',
}

export enum DishMapTypeEnum {
  NORMAL = 'NORMAL',
  COMBO = 'COMBO',
}

export enum MainDishMapTypeEnum {
  MAIN = 'MAIN',
  SIDE = 'SIDE',
}

export enum BillStatusEnum {
  PENDING = 'PENDING',
  PAID = 'PAID',
  CANCELLED = 'CANCELLED',
}

export enum PayTypeEnum {
  CASH = 'CASH',
  CARD = 'CARD',
  ONLINE = 'ONLINE',
}

export enum BillTypeEnum {
  DINE_IN = 'DINE_IN',
  TAKEOUT = 'TAKEOUT',
  DELIVERY = 'DELIVERY',
}
