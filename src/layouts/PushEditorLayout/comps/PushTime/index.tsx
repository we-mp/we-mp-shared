/* eslint-disable @typescript-eslint/indent */
import dayjs from 'dayjs';
import { form } from '@cool/cool-ui';
import React, { PropsWithChildren, useEffect, useMemo } from 'react';
// import relativeTime from 'dayjs/plugin/relativeTime';

import { IPushSchedule, IPushScheduleType } from '@/subtree/shared/src/models/PushSchedule';

import styles from './index.module.scss';
import getPrevOrNextDateText from '@/subtree/shared/src/libs/getPrevOrNextDateText';
import { Checkbox } from '@alifd/next';
import { useImmerState, usePersistFn } from 'cool-hooks';

// dayjs.extend(relativeTime);
const { DatePicker, Radio, TimePicker } = form;
interface Props {
  pushSchedule: IPushSchedule;
  isEditing: boolean;
  radioOptions?: IPushScheduleType[];
  onChange: (payload: IPushSchedule) => void;
}

const currentDate = dayjs();

const datePreset = {
  现在: () => dayjs(),
  '10分钟后': () => dayjs().add(10, 'minute').add(30, 'second'),
};

const renderTimeMenuItems = (list: Array<{ value: number }>) =>
  list.map(({ value }) => ({
    value,
    label: value > 9 ? String(value) : `0${value}`,
  }));

function DateText({ date }: { date: number }) {
  const res = getPrevOrNextDateText(date);
  // const res = dayjs(date).fromNow();
  return <span>{res.text}</span>;
}

const disabledDate = (date: typeof dayjs) => {
  return +date < +currentDate.subtract(1, 'day');
};

const RADIO_OPTIONS: Array<{
  label: string;
  value: IPushScheduleType;
}> = [
  {
    label: '立即推送',
    value: 'immediately',
  },
  {
    label: '定时',
    value: 'once',
  },
  {
    label: '每天',
    value: 'everyday',
  },
  {
    label: '每周',
    value: 'week',
  },
];

const CHECK_WEEK_OPTIONS = [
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

const today = dayjs(dayjs().format('YYYY-MM-DD'));
export default ({ pushSchedule, isEditing, radioOptions, onChange }: PropsWithChildren<Props>) => {
  // STEP: 如果原来没有值就设置一个默认的

  const [pushTimeState, setPushTimeState] = useImmerState<
    {
      [key in IPushSchedule['type']]: number;
    }
  >({
    immediately: -1,
    once: -1,
    everyday: -1,
    week: -1,
  });

  const currentTime = useMemo(() => today.add(pushSchedule.data, 'second').format('HH:mm:ss'), [pushSchedule.data]);
  const options = useMemo(() => {
    let result: Array<{
      label: string;
      value: IPushScheduleType;
    }> = [];

    if (radioOptions) {
      radioOptions.forEach((item) => {
        const newItem = RADIO_OPTIONS.find((childItem) => childItem.value === item);
        if (newItem) {
          result.push(newItem);
        }
      });
    } else {
      result = [...RADIO_OPTIONS];
    }

    return result;
  }, [radioOptions]);

  const changeType = usePersistFn((type: IPushSchedule['type']) => {
    const typeTime: {
      [key in IPushSchedule['type']]: number;
    } = {
      once: +new Date(),
      everyday: dayjs(new Date()).diff(today.format('YYYY-MM-DD'), 'second'),
      week: dayjs(new Date()).diff(today.format('YYYY-MM-DD'), 'second'),
      immediately: +new Date(),
    };

    const data = pushTimeState[type] === -1 ? typeTime[type] : pushTimeState[type];
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    const result = {
      type,
      data,
    } as IPushSchedule;

    onChange(result);
  });

  useEffect(() => {
    setPushTimeState((draft) => {
      draft[`${pushSchedule.type}`] = pushSchedule.data;
    });
  }, [pushSchedule, pushTimeState, setPushTimeState]);

  return (
    <>
      <Radio.Group
        shape="button"
        dataSource={options}
        size="large"
        value={pushSchedule.type}
        // @ts-ignore Fusion类型错误
        isPreview={!isEditing}
        className="next-radio-group-full mt2n mb2n"
        onChange={changeType}
      />

      {pushSchedule.type === 'everyday' && (
        <TimePicker
          size="large"
          // @ts-ignore Fusion类型错误
          isPreview={!isEditing}
          format="HH:mm"
          value={dayjs(currentTime, 'HH:mm:ss')}
          renderTimeMenuItems={renderTimeMenuItems}
          style={{
            display: 'block',
            width: '100%',
          }}
          // value={today.add(pushSchedule.data, 'second').format('HH:mm:ss')}
          onChange={(e) => {
            onChange({
              ...pushSchedule,
              // @ts-ignore Fusion类型错误
              data: e.diff(today.format('YYYY-MM-DD'), 'second'),
            });
          }}
        />
      )}

      {pushSchedule.type === 'once' && (
        <div className={styles.DatePicker}>
          <DatePicker
            type="date"
            size="large"
            preset={datePreset}
            value={pushSchedule.data}
            format="YYYY-MM-DD HH:mm"
            onChange={(e) => {
              onChange({
                ...pushSchedule,
                data: +e,
              });
            }}
            timePanelProps={{
              renderTimeMenuItems,
              format: 'HH:mm',
            }}
            className="mt2n"
            style={{
              display: 'block',
              width: '100%',
            }}
            isPreview={!isEditing}
            // @ts-ignore Fusion类型错误
            disabledDate={disabledDate}
            showTime
          />

          <div className={styles.DateText}>
            <DateText date={pushSchedule.data} />
          </div>
        </div>
      )}

      {pushSchedule.type === 'week' && (
        <div>
          <div className={styles.CheckGroup}>
            <Checkbox.Group
              value={pushSchedule.weekList}
              dataSource={CHECK_WEEK_OPTIONS}
              // @ts-ignore Fusion类型错误
              isPreview={!isEditing}
              onChange={(value) => {
                onChange({
                  ...pushSchedule,
                  weekList: value.map((item) => Number(item)),
                });
              }}
            />
          </div>
          <div style={{ marginTop: 16 }}>
            <TimePicker
              placeholder="选择推送时间"
              size="large"
              format="HH:mm"
              value={dayjs(currentTime, 'HH:mm:ss')}
              // @ts-ignore Fusion类型错误
              isPreview={!isEditing}
              renderTimeMenuItems={renderTimeMenuItems}
              onChange={(e) => {
                onChange({
                  ...pushSchedule,
                  // @ts-ignore Fusion类型错误
                  data: e.diff(today.format('YYYY-MM-DD'), 'second'),
                });
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};
