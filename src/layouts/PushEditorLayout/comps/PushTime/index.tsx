/* eslint-disable @typescript-eslint/indent */
import dayjs from 'dayjs';
import { form } from '@cool/cool-ui';
import React, { forwardRef, PropsWithChildren, useEffect, useMemo } from 'react';
// import relativeTime from 'dayjs/plugin/relativeTime';

import { IPushSchedule, IPushScheduleType } from '@/subtree/shared/src/models/PushSchedule';

import styles from './index.module.scss';
import getPrevOrNextDateText from '@/subtree/shared/src/libs/getPrevOrNextDateText';
import { useImmerState, usePersistFn } from 'cool-hooks';
import { WEEK_OPTIONS } from '@/subtree/shared/src/models/PushPlanNew';

// dayjs.extend(relativeTime);
const { DatePicker, Radio, TimePicker, Checkbox } = form;
interface Props {
  pushSchedule: IPushSchedule;
  isEditing: boolean;
  radioDisabled?: boolean;
  contentDisabled?: boolean;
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
    label: '每小时',
    value: 'everyHour',
  },
  {
    label: '每周',
    value: 'week',
  },
  {
    label: '按小时',
    value: 'hour',
  },
  {
    label: '按分钟',
    value: 'minute',
  },
  {
    label: '按秒',
    value: 'second',
  },
  {
    label: '手动',
    value: 'manual',
  },
  {
    label: '事件触发',
    value: 'event',
  },
];

const today = dayjs(dayjs().format('YYYY-MM-DD'));
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default forwardRef(
  (
    { pushSchedule, isEditing, radioDisabled, contentDisabled, radioOptions, onChange }: PropsWithChildren<Props>,
    ref,
  ) => {
    // STEP: 如果原来没有值就设置一个默认的

    const [pushTimeState, setPushTimeState] = useImmerState<{
      [key in IPushSchedule['type']]: number;
    }>({
      immediately: -1,
      once: -1,
      everyday: -1,
      week: -1,
      hour: -1,
      minute: -1,
      second: -1,
      manual: -1,
      event: -1,
      everyHour: -1,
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
        hour: 1,
        minute: 1,
        second: 60,
        immediately: +new Date(),
        manual: +new Date(),
        event: +new Date(),
        everyHour: 0,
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
          value={pushSchedule.type}
          // @ts-ignore Fusion类型错误
          isPreview={!isEditing}
          disabled={radioDisabled}
          className="next-radio-group-full mt2n mb2n"
          onChange={changeType}
        />

        {pushSchedule.type === 'everyday' && (
          <TimePicker
            // @ts-ignore Fusion类型错误
            isPreview={!isEditing}
            format="HH:mm"
            value={dayjs(currentTime, 'HH:mm:ss')}
            renderTimeMenuItems={renderTimeMenuItems}
            style={{
              display: 'block',
              width: '100%',
            }}
            hasClear={false}
            disabled={contentDisabled}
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

        {pushSchedule.type === 'everyHour' && (
          <TimePicker
            // @ts-ignore Fusion类型错误
            isPreview={!isEditing}
            format="mm 分"
            value={dayjs().startOf('day').second(pushSchedule.data)}
            renderTimeMenuItems={renderTimeMenuItems}
            style={{
              display: 'block',
              width: '100%',
            }}
            hasClear={false}
            disabled={contentDisabled}
            onChange={(e) => {
              onChange({
                ...pushSchedule,
                data: e.minute() * 60,
              });
            }}
          />
        )}

        {pushSchedule.type === 'once' && (
          <div className={styles.DatePicker}>
            <DatePicker
              type="date"
              preset={datePreset}
              value={pushSchedule.data}
              format="YYYY-MM-DD HH:mm"
              disabled={contentDisabled}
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
                dataSource={WEEK_OPTIONS}
                // @ts-ignore Fusion类型错误
                isPreview={!isEditing}
                disabled={contentDisabled}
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
                format="HH:mm"
                value={dayjs(currentTime, 'HH:mm:ss')}
                // @ts-ignore Fusion类型错误
                isPreview={!isEditing}
                disabled={contentDisabled}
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

        {pushSchedule.type === 'second' && (
          <form.NumberPicker
            isPreview={!isEditing}
            disabled={contentDisabled}
            value={pushSchedule.data}
            style={{ minWidth: 140 }}
            label="每"
            innerAfter="秒"
            onChange={(val) => {
              onChange({
                ...pushSchedule,
                data: val,
              });
            }}
            renderPreview={(val) => `每${val}秒`}
          />
        )}

        {pushSchedule.type === 'minute' && (
          <form.NumberPicker
            isPreview={!isEditing}
            disabled={contentDisabled}
            value={pushSchedule.data}
            style={{ minWidth: 130 }}
            label="每"
            innerAfter="分钟"
            onChange={(val) => {
              onChange({
                ...pushSchedule,
                data: val,
              });
            }}
            renderPreview={(val) => `每${val}分钟`}
          />
        )}

        {pushSchedule.type === 'hour' && (
          <form.NumberPicker
            isPreview={!isEditing}
            disabled={contentDisabled}
            value={pushSchedule.data}
            style={{ minWidth: 130 }}
            label="每"
            innerAfter="小时"
            onChange={(val) => {
              onChange({
                ...pushSchedule,
                data: val,
              });
            }}
            renderPreview={(val) => `每${val}小时`}
          />
        )}
      </>
    );
  },
);
