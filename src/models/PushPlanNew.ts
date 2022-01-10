import dayjs from 'dayjs';
import { IPushSchedule, IPushScheduleType } from './PushSchedule';

export enum EPushPlanStatus {
  PUSHING = 'pushing', // 推送中
  SUCCESS = 'success', // 推送成功
  FAIL = 'fail', // 推送失败
  PLANNING = 'planning', // 待推送
  DELETE = 'delete', // 已删除
  PAUSE = 'pause', // 已暂停
}

const STATUS_DATA: {
  [key in EPushPlanStatus]: {
    icon: string;
    iconColor: string;
    label: string;
    value: string;
  };
} = {
  [EPushPlanStatus.PLANNING]: {
    label: '待推送',
    value: EPushPlanStatus.PLANNING,
    icon: 'wait-bg',
    iconColor: '#4c84ff',
  },
  [EPushPlanStatus.PAUSE]: {
    label: '已暂停',
    value: EPushPlanStatus.PAUSE,
    icon: 'pause-bg',
    iconColor: '#ffb64c',
  },
  [EPushPlanStatus.SUCCESS]: {
    label: '推送成功',
    value: EPushPlanStatus.SUCCESS,
    icon: 'success-bg',
    iconColor: '#15c96d',
  },
  [EPushPlanStatus.FAIL]: {
    label: '推送失败',
    value: EPushPlanStatus.FAIL,
    icon: 'fail-bg',
    iconColor: '#99a9bf',
  },
  [EPushPlanStatus.PUSHING]: {
    label: '推送中',
    value: EPushPlanStatus.PUSHING,
    icon: 'pushing-bg',
    iconColor: '#7977e7',
  },
  [EPushPlanStatus.DELETE]: {
    label: '已删除',
    value: EPushPlanStatus.DELETE,
    icon: '',
    iconColor: '',
  },
};

/** 推送计划类型 */
export enum EPushPlanItemType {
  ALL = 'all',
  ONCE = 'regular', // 定时-单次 触发-单次
  LOOP = 'loop', // 定时-循环
}

export interface IPushPlanItem {
  id: number;
  name: string;
  createTime: number;
  status: EPushPlanStatus;
  actualNum: number;
  accruedNum: number;
  officialList: Array<{
    headImg: string;
    id: number;
    nickname: string;
  }>;
  /** 推送时间 定期/立即 = 定时时间 每天/每周 = 下次推送时间 */
  pushTime: number;
  lastPushTime: number;
  nextPushTime: number;
  pushSchedule: IPushSchedule;
  errors: Array<{ id: number; headImg: string; nickname: string; fail: string }>;
}

/** 推送记录 */
export interface IPushPlanRecordItem {
  id: number;
  pushTime: number;
  status: EPushPlanStatus;
  accruedNum: number;
  actualNum: number;
  useTime: number;
  officialInfoList: Array<{
    id: number;
    nickname: string;
    headImg: string;
    num: number;
  }>;
  errors: Array<{
    id: number;
    nickname: string;
    headImg: string;
    fail: string;
  }>;
  children: IPushPlanRecordItem[];
}

export type IPushPlanStatusRadio = {
  [key in EPushPlanStatus]: number;
} & {
  total: number;
};

export const WEEK_OPTIONS = [
  {
    label: '周一',
    value: 1,
  },
  {
    label: '周二',
    value: 2,
  },
  {
    label: '周三',
    value: 3,
  },
  {
    label: '周四',
    value: 4,
  },
  {
    label: '周五',
    value: 5,
  },
  {
    label: '周六',
    value: 6,
  },
  {
    label: '周日',
    value: 0,
  },
];

function diffSecondsToTime(seconds = 0) {
  const daySec = 24 * 60 * 60;
  const hourSec = 60 * 60;
  const minuteSec = 60;
  const hh = Math.floor((seconds % daySec) / hourSec);
  const mm = Math.floor((seconds % hourSec) / minuteSec);
  const ss = seconds % minuteSec;

  return {
    hh,
    mm,
    ss,
  };
}

export default class PushPlanModel {
  static get defaultItem(): IPushPlanItem {
    return {
      id: -1,
      name: '',
      createTime: 0,
      status: EPushPlanStatus.PLANNING,
      actualNum: 0,
      accruedNum: 0,
      officialList: [],
      pushTime: 0,
      lastPushTime: 0,
      nextPushTime: 0,
      pushSchedule: {
        type: 'immediately',
        data: 0,
      },
      errors: [],
    };
  }

  static getStatusInfo(status: EPushPlanStatus) {
    return STATUS_DATA[status];
  }

  static getPlanTypeInfo(pushSchedule: IPushPlanItem['pushSchedule']) {
    const info = {
      name: '',
      text: '',
    };

    switch (pushSchedule.type) {
      case 'immediately':
        info.name = '定时 - 单次';
        info.text = '立即推送';
        break;

      case 'once':
        info.name = '定时 - 单次';
        info.text = dayjs(pushSchedule.data).format('YYYY-MM-DD HH:mm');
        break;

      case 'everyday':
        info.name = '定时 - 周期';
        info.text = `每天 ${diffSecondsToTime(pushSchedule.data).hh}:${diffSecondsToTime(pushSchedule.data).mm}`;
        break;

      case 'week':
        info.name = '定时 - 周期';
        // 每周 一、二、三、四、五、六、日 13:00
        info.text = `每周  ${pushSchedule.weekList
          .map((item) => WEEK_OPTIONS.find((childItem) => childItem.value === item)?.label.replace('周', ''))
          .join(' ')} ${diffSecondsToTime(pushSchedule.data).hh}:${diffSecondsToTime(pushSchedule.data).mm}`;
        break;

      case 'everyHour':
        info.name = '定时 - 周期';
        info.text = `每小时 ${dayjs().minute(pushSchedule.data).format('mm')}分`;
        break;

      case 'hour':
        info.name = '定时 - 周期';
        info.text = `每${pushSchedule.data}小时`;
        break;

      case 'minute':
        info.name = '定时 - 周期';
        info.text = `每${pushSchedule.data}分钟`;
        break;

      case 'second':
        info.name = '定时 - 周期';
        info.text = `每${pushSchedule.data}秒`;
        break;

      case 'manual':
        info.name = '手动';
        info.text = '';
        break;

      case 'event':
        info.name = '事件触发';
        info.text = '';
        break;

      default:
        break;
    }

    return info;
  }

  static getPlanPauseInfo({
    pushTime,
    status,
    pushScheduleType,
  }: {
    pushTime: number;
    status: EPushPlanStatus;
    pushScheduleType: IPushScheduleType;
  }) {
    const isOverPushTime = +new Date() > pushTime;
    const pauseInfo = {
      disabled: true,
      message: '暂停计划',
    };

    switch (status) {
      case EPushPlanStatus.PUSHING:
        pauseInfo.message = '推送中无法暂停';
        break;

      case EPushPlanStatus.SUCCESS:
        pauseInfo.message = '计划已结束';
        break;

      case EPushPlanStatus.FAIL:
        pauseInfo.message = '计划已结束';
        break;

      case EPushPlanStatus.PLANNING:
        pauseInfo.disabled = false;

        break;

      case EPushPlanStatus.DELETE:
        break;

      case EPushPlanStatus.PAUSE:
        if (pushScheduleType === 'immediately') {
          // STEP: 立即推送可以直接开启
          pauseInfo.message = '开启计划';
          pauseInfo.disabled = false;
        } else if (isOverPushTime) {
          // CONDI: 根据计划时间判断
          pauseInfo.message = '已超过推送时间';
        } else {
          pauseInfo.message = '开启计划';
          pauseInfo.disabled = false;
        }

        break;

      default:
        break;
    }

    return pauseInfo;
  }

  static getPlanEditInfo({ status }: { status: EPushPlanStatus }) {
    const editInfo = {
      disabled: true,
      title: '',
      content: '',
      message: '编辑计划',
    };

    switch (status) {
      case EPushPlanStatus.PLANNING:
        editInfo.disabled = false;
        editInfo.title = '计划进行中';
        editInfo.content = '当前计划正在运行中，是否继续进行修改';
        break;

      case EPushPlanStatus.PUSHING:
        editInfo.title = '计划推送中';
        editInfo.content = '当前计划正在推送中，是否继续进行修改';
        editInfo.message = '计划正在推送中';
        break;

      case EPushPlanStatus.SUCCESS:
        editInfo.message = '计划已经结束';
        break;

      case EPushPlanStatus.FAIL:
        editInfo.message = '计划已经结束';
        break;

      case EPushPlanStatus.PAUSE:
        editInfo.disabled = false;
        break;

      default:
        break;
    }

    return editInfo;
  }
}
