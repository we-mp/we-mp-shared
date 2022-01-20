import { IAuthAccount } from './Auth';

export interface IUnionOrder {
  id: string;
  orderId: string;
  payTime: number;
  payMoney: string;
  commission: string;
  status: number;
  platformId: number;
}
export enum ReportDataProperty {
  TOTAL_COMMISSION = 'totalCommission',
  COMMISSION = 'commission',
  TOTAL_ORDER_NUM = 'totalOrderNum',
  ORDER_NUM = 'orderNum',
  TURNOVER = 'turnover',
  REFUND_RADIO = 'refundRadio',
  TOTAL_TURNOVER = 'totalTurnover',
  REFUND_TURNOVER = 'refundTurnover',
  REFUND_ORDER_NUM = 'refundOrderNum',
  REFUND_COMMISSION = 'refundCommission',
  PAYMENT_COMMISSION = 'paymentCommission',
  PAYMENT_ORDER_NUM = 'paymentOrderNum',
  PAYMENT_TURNOVER = 'paymentTurnover',

  CP_TO_PREV_DAY_COMMISSION = 'cpToPrevDyCommission',
  CP_TO_PREV_DAY_ORDER_NUM = 'cpToPrevDyOrderNum',
  CP_TO_PREV_REFUND_COMMISSION = 'cpToPrevDyRefundCommission',
  CP_TO_PREV_DAY_REFUND_ORDER_NUM = 'cpToPrevDyRefundOrderNum',
  CP_TO_PREV_DAY_REFUND_TURNOVER = 'cpToPrevDyRefundTurnover',
  CP_TO_PREV_DAY_TOTAL_COMMISSION = 'cpToPrevDyTotalCommission',
  CP_TO_PREV_DAY_TOTAL_ORDER_NUM = 'cpToPrevDyTotalOrderNum',
  CP_TO_PREV_DAY_TOTAL_TURNOVER = 'cpToPrevDyTotalTurnover',
  CP_TO_PREV_DAY_TURNOVER = 'cpToPrevDyTurnover',
  CP_TO_PREV_DAY_PAYMENT_TURNOVER = 'cpToPrevDyPaymentCommission',
  CP_TO_PREV_DAY_PAYMENT_COMMISSION = 'cpToPrevDyPaymentCommission',
  CP_TO_PREV_DAY_PAYMENT_ORDER_NUM = 'cpToPrevDyPaymentOrderNum',

  CP_TO_PREV_24_HOUR_PAYMENT_TURNOVER = 'cpToPrevNowPaymentTurnover',
  CP_TO_PREV_24_HOUR_PAYMENT_COMMISSION = 'cpToPrevNowPaymentCommission',
  CP_TO_PREV_24_HOUR_PAYMENT_ORDER_NUM = 'cpToPrevNowPaymentOrderNum',

  OUTPUT_VALUE_RADIO = 'outputValueRatio',
  CP_TO_PREV_DAY_OUTPUT_VALUE_RADIO = 'cpToPrevDyOutputValueRatio',

  CP_TO_PREV_REAL_TIME_PAYMENT_ORDER_NUM = 'cpToPrevRealTimePaymentOrderNum',
  CP_TO_PREV_REAL_TIME_PAYMENT_COMMISSION = 'cpToPrevRealTimePaymentCommission',
}

export interface IReportBase {
  [ReportDataProperty.COMMISSION]: string;
  [ReportDataProperty.ORDER_NUM]: number;
  [ReportDataProperty.REFUND_COMMISSION]: string;
  [ReportDataProperty.REFUND_ORDER_NUM]: number;
  [ReportDataProperty.REFUND_RADIO]: string;
  [ReportDataProperty.REFUND_TURNOVER]: string;
  [ReportDataProperty.TOTAL_COMMISSION]: string;
  [ReportDataProperty.TOTAL_ORDER_NUM]: number;
  [ReportDataProperty.TOTAL_TURNOVER]: string;
  [ReportDataProperty.TURNOVER]: string;
  [ReportDataProperty.PAYMENT_COMMISSION]: string;
  [ReportDataProperty.PAYMENT_ORDER_NUM]: number;
  [ReportDataProperty.PAYMENT_TURNOVER]: string;

  /** 产值 */
  [ReportDataProperty.OUTPUT_VALUE_RADIO]: number;
  /** 产值 - 较昨日同时刻 */
  [ReportDataProperty.CP_TO_PREV_DAY_OUTPUT_VALUE_RADIO]: number;
  /** 预估订单 - 较昨日同时刻  */
  [ReportDataProperty.CP_TO_PREV_REAL_TIME_PAYMENT_ORDER_NUM]: number;
  /** 预估佣金 - 较昨日同时刻  */
  [ReportDataProperty.CP_TO_PREV_REAL_TIME_PAYMENT_COMMISSION]: number;
}

export interface IReport extends IReportBase {
  channelId: number;
  channelName: string;
  endTime: number;
  startTime: number;
  platformId: number;
  platformName: string;
  promotionId: number;
  promotionName: string;

  [ReportDataProperty.CP_TO_PREV_DAY_COMMISSION]: number;
  [ReportDataProperty.CP_TO_PREV_DAY_ORDER_NUM]: number;
  [ReportDataProperty.CP_TO_PREV_REFUND_COMMISSION]: number;
  [ReportDataProperty.CP_TO_PREV_DAY_REFUND_ORDER_NUM]: number;
  [ReportDataProperty.CP_TO_PREV_DAY_REFUND_TURNOVER]: number;
  [ReportDataProperty.CP_TO_PREV_DAY_TOTAL_COMMISSION]: number;
  [ReportDataProperty.CP_TO_PREV_DAY_TOTAL_ORDER_NUM]: number;
  [ReportDataProperty.CP_TO_PREV_DAY_TOTAL_TURNOVER]: number;
  [ReportDataProperty.CP_TO_PREV_DAY_TURNOVER]: number;
}

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface IReportTotalInfo extends IReportBase {}

export const getDefaultUnionReport = () => {
  const result: IReport = {
    channelId: 0,
    channelName: '',
    commission: '0',
    endTime: 0,
    orderNum: 0,
    platformId: 0,
    platformName: '',
    promotionId: 0,
    promotionName: '',
    refundCommission: '0',
    refundOrderNum: 0,
    refundRadio: '0',
    refundTurnover: '0',
    startTime: 0,
    totalCommission: '0',
    totalOrderNum: 0,
    totalTurnover: '0',
    turnover: '0',
    paymentCommission: '0',
    paymentOrderNum: 0,
    paymentTurnover: '0',
    cpToPrevDyCommission: 0,
    cpToPrevDyOrderNum: 0,
    cpToPrevDyRefundCommission: 0,
    cpToPrevDyRefundOrderNum: 0,
    cpToPrevDyRefundTurnover: 0,
    cpToPrevDyTotalCommission: 0,
    cpToPrevDyTotalOrderNum: 0,
    cpToPrevDyTotalTurnover: 0,
    cpToPrevDyTurnover: 0,
    [ReportDataProperty.OUTPUT_VALUE_RADIO]: 0,
    [ReportDataProperty.CP_TO_PREV_DAY_OUTPUT_VALUE_RADIO]: 0,
    [ReportDataProperty.CP_TO_PREV_REAL_TIME_PAYMENT_ORDER_NUM]: 0,
    [ReportDataProperty.CP_TO_PREV_REAL_TIME_PAYMENT_COMMISSION]: 0,
  };
  return result;
};

export const ReportDataProperties: Array<{
  label: string;
  value: ReportDataProperty;
  desc?: string;
}> = [
  {
    label: '总销售额',
    value: ReportDataProperty.TOTAL_TURNOVER,
    // desc: '除已失效以外(待结算、已结算)的订单下单金额总和',
    desc: '所有订单的下单金额总和，包含已失效订单',
  },
  {
    label: '预估销售额',
    value: ReportDataProperty.PAYMENT_TURNOVER,
    desc: '已付款的订单下单金额总和，包含待结算和已结算订单',
  },
  {
    label: '总佣金',
    value: ReportDataProperty.TOTAL_COMMISSION,
    desc: '所有订单的佣金总和，包含已失效订单',
  },
  {
    label: '预估佣金',
    value: ReportDataProperty.PAYMENT_COMMISSION,
    desc: '已付款的订单佣金总和，包含待结算和已结算订单',
  },
  {
    label: '总订单量',
    value: ReportDataProperty.TOTAL_ORDER_NUM,
    desc: '所有状态订单的数量，包含已失效订单',
  },
  {
    label: '预估订单量',
    value: ReportDataProperty.PAYMENT_ORDER_NUM,
    desc: '已付款的订单数量，包含待结算和已结算订单',
  },
  {
    label: '无效订单销售额',
    value: ReportDataProperty.REFUND_TURNOVER,
    desc: '已失效的订单下单金额总和',
  },
  {
    label: '无效订单佣金',
    value: ReportDataProperty.REFUND_COMMISSION,
    desc: '已失效的订单佣金总和',
  },
  {
    label: '无效订单量',
    value: ReportDataProperty.REFUND_ORDER_NUM,
    desc: '已失效的订单数量',
  },
  {
    label: '失效率',
    value: ReportDataProperty.REFUND_RADIO,
    desc: '已失效订单数量在总订单数量中的占比',
  },
];

export enum UnionPlatform {
  ELE = 1,
  MEITUAN_UNION = 2,
  MEITUAN_FENXIAO = 3,
}

export enum UnionOrderStatus {
  ALL = 0, // 全部
  SETTLED = 1, // 已结算
  UNSETTLED = 2, // 待结算
  EXPIRED = 3, // 已失效
}

export enum UnionTimeDimension {
  /** 按天 */
  DAY,
  /** 【暂无实现】按天累计 */
  DAY_TO_DATE, //
  /** 【暂无实现】按天分布 */
  DAY_DIST,
  /** 按小时 */
  HOUR,
  /** 按时段累计 */
  HOUR_TO_DATE, //
  /** 按时段分布 */
  HOUR_DIST, //
}

const UnionOrderStatusInfo = {
  [UnionOrderStatus.SETTLED]: {
    label: '已结算',
    value: UnionOrderStatus.SETTLED,
    style: {
      color: 'green',
    },
  },
  [UnionOrderStatus.UNSETTLED]: {
    label: '待结算',
    value: UnionOrderStatus.UNSETTLED,
    style: {
      color: 'blue',
    },
  },
  [UnionOrderStatus.EXPIRED]: {
    label: '已失效',
    value: UnionOrderStatus.EXPIRED,
    style: {
      color: '#d4d9e0',
    },
  },
};

export const getOrderStatusInfo = (status: number) => {
  return UnionOrderStatusInfo[status];
};

export enum EUnionPlatform {
  UNKNOWN = 1,
  ELE = 1,
  MEITUAN_UNION,
  MEITUAN_DIST,
}
export interface IUnionChannelItem {
  id: number;
  name: string;
  key: string;
  platformId: EUnionPlatform;
  platformName: string;
  accountId: number;
  accountName: string;
}

export interface IAddChannelData {
  accountId: number;
  platformId: number;
  name: string;
  key: string;
}
export interface IUpdateChannelData extends IAddChannelData {
  id: number;
}

export interface IUnionAdItem {
  id: number;
  name: string;
  originId: string;
  platformId: EUnionPlatform;
  platformName: string;
  accountId: number;
  accountName: string;
  channelId: number;
  channelName: string;
  alias: string;
}

export interface IAddAddData {
  accountId: number;
  platformId: number;
  channelId: number;
  name: string;
  originId: string;
}
export interface IUpdateAddData extends IAddAddData {
  id: number;
}

export type IUnionAccountItem = IAuthAccount & {
  adNum: number;
  overdue: boolean;
  overdueDescription: string;
  enable: boolean;
};

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace UnionModel {
  export interface IncomeReportItem {
    id: number;
    date: number;
    eleCommission: string;
    eleCommissionPercentage: number;
    eleCommissionCpPrevDay: number;
    mtUnionCommission: string;
    mtUnionCommissionPercentage: number;
    mtUnionCommissionCpPrevDay: number;
    mtDistCommission: string;
    mtDistCommissionPercentage: number;
    mtDistCommissionCpPrevDay: number;
    totalCommission: string;
    commissionCpPreDay: number;
    outputValue: number;
    outputValueCpPreDay: number;
    remark: string;
    fansNum: number;
  }
}

export type IUnionAccountMode = 'add' | 'put';
