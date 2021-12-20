/** 定时推送  */
export interface IPushScheduleUseTiming {
  /** 类型 */
  type: 'once';
  /** 定时时间戳 */
  data: number;
}

/** 立即推送  */
export interface IPushScheduleUseImmediately {
  /** 类型 */
  type: 'immediately';
  /** 定时时间戳(仅做类型兼容，无实际用处) */
  data: number;
}

/** 每日推送  */
export interface IPushScheduleUseEveryday {
  /** 类型 */
  type: 'everyday';
  /** 定时时间戳 */
  data: number;
}

export interface IPushScheduleUseEveryHour {
  /** 类型 */
  type: 'everyHour';
  /** 定时时间戳 */
  data: number;
}

export interface IPushScheduleUseEveryWeek {
  /** 类型 */
  type: 'week';
  /** 定时时间戳 */
  data: number;
  /** 选择的星期 */
  weekList: number[];
}

export interface IPushScheduleUseTheSecond {
  /** 类型 */
  type: 'second';
  /** 定时时间戳 */
  data: number;
}

export interface IPushScheduleUseTheMinute {
  /** 类型 */
  type: 'minute';
  /** 定时时间戳 */
  data: number;
}

export interface IPushScheduleUseTheHour {
  /** 类型 */
  type: 'hour';
  /** 定时时间戳 */
  data: number;
}

export interface IPushScheduleUseManual {
  /** 类型 */
  type: 'manual';
  /** 定时时间戳(仅做类型兼容，无实际用处) */
  data: number;
}

export interface IPushScheduleUseEvent {
  /** 类型 */
  type: 'event';
  /** 定时时间戳(仅做类型兼容，无实际用处) */
  data: number;
}

/** 推送时间安排 */
export type IPushSchedule =
  | IPushScheduleUseEveryWeek
  | IPushScheduleUseTheHour
  | IPushScheduleUseTheMinute
  | IPushScheduleUseTheSecond
  | IPushScheduleUseEveryday
  | IPushScheduleUseEveryHour
  | IPushScheduleUseImmediately
  | IPushScheduleUseTiming
  | IPushScheduleUseManual
  | IPushScheduleUseEvent;

export type IPushScheduleType = IPushSchedule['type'];
