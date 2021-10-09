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
}

export interface IReport {
  channelId: number;
  channelName: string;
  endTime: number;
  startTime: number;
  platformId: number;
  platformName: string;
  promotionId: number;
  promotionName: string;
  [ReportDataProperty.COMMISSION]: string;
  [ReportDataProperty.ORDER_NUM]: string;
  [ReportDataProperty.REFUND_COMMISSION]: string;
  [ReportDataProperty.REFUND_ORDER_NUM]: string;
  [ReportDataProperty.REFUND_RADIO]: string;
  [ReportDataProperty.REFUND_TURNOVER]: string;
  [ReportDataProperty.TOTAL_COMMISSION]: string;
  [ReportDataProperty.TOTAL_ORDER_NUM]: string;
  [ReportDataProperty.TOTAL_TURNOVER]: string;
  [ReportDataProperty.TURNOVER]: string;
}

export const getDefaultUnionReport = () => {
  const result: IReport = {
    channelId: 0,
    channelName: '',
    commission: '0',
    endTime: 0,
    orderNum: '0',
    platformId: 0,
    platformName: '',
    promotionId: 0,
    promotionName: '',
    refundCommission: '0',
    refundOrderNum: '0',
    refundRadio: '0',
    refundTurnover: '0',
    startTime: 0,
    totalCommission: '0',
    totalOrderNum: '0',
    totalTurnover: '0',
    turnover: '0',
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
    // desc: '除已失效以外(已付款、已结算)的订单下单金额总和',
    desc: '所有订单的下单金额总和，包含已失效订单',
  },
  {
    label: '有效销售额',
    value: ReportDataProperty.TURNOVER,
    desc: '已结算的订单下单金额总和',
  },
  {
    label: '总佣金',
    value: ReportDataProperty.TOTAL_COMMISSION,
    desc: '所有订单的佣金总和，包含已失效订单',
  },
  {
    label: '有效佣金',
    value: ReportDataProperty.COMMISSION,
    desc: '已结算的订单佣金总和',
  },
  {
    label: '总订单量',
    value: ReportDataProperty.TOTAL_ORDER_NUM,
    desc: '所有状态订单的数量，包含已失效订单',
  },
  {
    label: '有效订单量',
    value: ReportDataProperty.ORDER_NUM,
    desc: '已结算的订单数量',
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
  PAID = 2, // 已支付
  EXPIRED = 3, // 已失效
}

export enum UnionTimeDimension {
  DAY, // 天
  DAY_TO_DATE, // 【暂无需实现】天截止
  DAY_DIST, // 【暂无需实现】天分布
  HOUR, // 小时
  HOUR_TO_DATE, // 【已实现】小时截止 => 一天内各个小时已累计数据
  HOUR_DIST, // 【已实现】小时分布 => 将数据分布各个小时内
}

const UnionOrderStatusInfo = {
  [UnionOrderStatus.SETTLED]: {
    label: '已结算',
    value: UnionOrderStatus.SETTLED,
    style: {
      color: 'green',
    },
  },
  [UnionOrderStatus.PAID]: {
    label: '已付款',
    value: UnionOrderStatus.PAID,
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

// const UnionEleOrderStatusInfo = {
//   3: {
//     label: '已结算',
//     value: UnionOrderStatus.SETTLED,
//   },
//   12: {
//     label: '已付款',
//     value: UnionOrderStatus.PAID,
//   },
//   13: {
//     label: '已失效',
//     value: UnionOrderStatus.EXPIRED,
//   },
//   14: {
//     label: '确认收货',
//     value: UnionOrderStatus.PAID,
//   },
// };

// const UnionMeituanUnionOrderStatusInfo = {
//   8: {
//     label: '已结算',
//     value: UnionOrderStatus.SETTLED,
//   },
//   1: {
//     label: '已付款',
//     value: UnionOrderStatus.PAID,
//   },
//   9: {
//     label: '已失效',
//     value: UnionOrderStatus.EXPIRED,
//   },
// };

// const UnionMeituanFenxiaoOrderStatusInfo = {
//   3: {
//     label: '已结算',
//     value: UnionOrderStatus.SETTLED,
//   },
//   1: {
//     label: '已付款',
//     value: UnionOrderStatus.PAID,
//   },
//   2: {
//     label: '已付款',
//     value: UnionOrderStatus.PAID,
//   },
//   9: {
//     label: '已失效',
//     value: UnionOrderStatus.EXPIRED,
//   },
//   999: {
//     label: '已失效',
//     value: UnionOrderStatus.EXPIRED,
//   },
// };

export const getOrderStatusInfo = (status: number) => {
  return UnionOrderStatusInfo[status];
};

// export const getOrderStatusByPlatform = (status: number, platform: UnionPlatform) => {
//   let result: {
//     label: string;
//     value: UnionOrderStatus | undefined;
//   } = {
//     label: '',
//     value: undefined,
//   };

//   switch (platform) {
//     case UnionPlatform.ELE:
//       result = UnionEleOrderStatusInfo[status];
//       break;

//     case UnionPlatform.MEITUAN_UNION:
//       result = UnionMeituanUnionOrderStatusInfo[status];
//       break;

//     case UnionPlatform.MEITUAN_FENXIAO:
//       result = UnionMeituanFenxiaoOrderStatusInfo[status];
//       break;

//     default:
//       break;
//   }

//   return result;
// };

// export const getPlatformOrderStatus = (status: number, platform: UnionPlatform) => {
//   let result: {
//     label: string;
//     value: number | undefined;
//   } = {
//     label: '',
//     value: undefined,
//   };

//   let keys: string[] = [];
//   switch (platform) {
//     case UnionPlatform.ELE:
//       keys = Object.keys(UnionEleOrderStatusInfo);
//       for (let i = 0; i < Object.keys(UnionEleOrderStatusInfo).length; i += 1) {
//         if (UnionEleOrderStatusInfo[keys[i]].value === status) {
//           result = {
//             value: Number(keys[i]),
//             label: UnionEleOrderStatusInfo[keys[i]].label,
//           };
//           break;
//         }
//       }
//       break;

//     case UnionPlatform.MEITUAN_UNION:
//       keys = Object.keys(UnionMeituanUnionOrderStatusInfo);
//       for (let i = 0; i < Object.keys(UnionMeituanUnionOrderStatusInfo).length; i += 1) {
//         if (UnionMeituanUnionOrderStatusInfo[keys[i]].value === status) {
//           result = {
//             value: Number(keys[i]),
//             label: UnionMeituanUnionOrderStatusInfo[keys[i]].label,
//           };

//           break;
//         }
//       }
//       break;

//     case UnionPlatform.MEITUAN_FENXIAO:
//       keys = Object.keys(UnionMeituanFenxiaoOrderStatusInfo);
//       for (let i = 0; i < Object.keys(UnionMeituanFenxiaoOrderStatusInfo).length; i += 1) {
//         if (UnionMeituanFenxiaoOrderStatusInfo[keys[i]].value === status) {
//           result = {
//             value: Number(keys[i]),
//             label: UnionMeituanFenxiaoOrderStatusInfo[keys[i]].label,
//           };
//           break;
//         }
//       }
//       break;

//     default:
//       break;
//   }

//   return result;
// };

export interface IUnionChannelItem {
  id: number;
  name: string;
  key: string;
  platformId: number;
  platformName: string;
}
