export enum EPlanStatus {
  START = 'start', // 正常
  DELETE = 'delete', // 已删除
  PAUSE = 'pause', // 已暂停
}

export interface IPlanBatchResultItem {
  id: number;
  name: string;
  error: string;
}

const STATUS_DATA: {
  [key in EPlanStatus]: {
    icon: string;
    iconColor: string;
    label: string;
    value: string;
  };
} = {
  [EPlanStatus.START]: {
    label: '正常',
    value: EPlanStatus.START,
    icon: 'pause-bg',
    iconColor: '#ffb64c',
  },
  [EPlanStatus.PAUSE]: {
    label: '已暂停',
    value: EPlanStatus.PAUSE,
    icon: 'pause-bg',
    iconColor: '#ffb64c',
  },
  [EPlanStatus.DELETE]: {
    label: '已删除',
    value: EPlanStatus.DELETE,
    icon: '',
    iconColor: '',
  },
};

export default class PlanModel {
  static getStatusInfo(status: EPlanStatus) {
    return STATUS_DATA[status];
  }

  static getPlanEditInfo({ status }: { status: EPlanStatus }) {
    const editInfo = {
      disabled: true,
      title: '',
      content: '',
      message: '编辑计划',
    };

    switch (status) {
      case EPlanStatus.START:
        editInfo.disabled = false;
        editInfo.title = '计划进行中';
        editInfo.content = '当前计划正在运行中，是否继续进行修改';
        break;

      case EPlanStatus.PAUSE:
        editInfo.disabled = false;
        break;

      default:
        break;
    }

    return editInfo;
  }
}
