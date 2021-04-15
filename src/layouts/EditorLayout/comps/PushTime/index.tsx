import dayjs from 'dayjs';
import { form } from '@cool/cool-ui';
import React, { PropsWithChildren, useEffect } from 'react';
// import relativeTime from 'dayjs/plugin/relativeTime';

import { IPushSchedule } from '@/models/Schedule';

import styles from './index.module.scss';
import getPrevOrNextDateText from '@/subtree/shared/src/libs/getPrevOrNextDateText';
import { useImmerState, usePersistFn } from 'cool-hooks';
import { IPushPlanItemType } from '@/models/Plan';

// dayjs.extend(relativeTime);
const { DatePicker, Radio } = form;
interface Props {
  pushTime: number;
  pushType: IPushPlanItemType;
  isEditing: boolean;
  onChange: (pushTime: number, pushType: IPushPlanItemType) => void;
}

const currentDate = dayjs();

const datePreset = {
  现在: () => dayjs(),
  '10分钟后': () => dayjs().add(10, 'minute').add(30, 'second'),
};

const renderTimeMenuItems = (list) =>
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

const RADIO_OPTIONS = [
  {
    label: '立即推送',
    value: 'immediately',
  },
  {
    label: '定时',
    value: 'once',
  },
];

export default ({ pushTime, pushType, isEditing, onChange }: PropsWithChildren<Props>) => {
  // STEP: 如果原来没有值就设置一个默认的

  const [pushTimeState, setPushTimeState] = useImmerState<{
    [prop: string]: number;
  }>({
    immediately: -1,
    once: -1,
  });

  const changeType = usePersistFn((type: IPushPlanItemType) => {
    const typeTime = {
      once: +new Date(),
    };

    const data = pushTimeState[type] === -1 ? typeTime[type] : pushTimeState[type];

    onChange(data, type);
  });

  useEffect(() => {
    if (pushTimeState[pushType] !== -1) return;
    setPushTimeState((draft) => {
      draft[`${pushType}`] = pushTime;
    });
  }, [pushTime, pushTimeState, pushType, setPushTimeState]);

  return (
    <>
      <Radio.Group
        shape="button"
        dataSource={RADIO_OPTIONS}
        size="large"
        value={pushType}
        isPreview={!isEditing}
        className="next-radio-group-full mt2n mb2n"
        onChange={changeType}
      />

      {pushType === 'once' && (
        <div className={styles.DatePicker}>
          <DatePicker
            type="date"
            size="large"
            preset={datePreset}
            value={pushTime}
            onChange={(e) => {
              onChange(+e, pushType);
            }}
            format="YYYY-MM-DD HH:mm"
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
            disabledDate={disabledDate}
            showTime
          />

          <div className={styles.DateText}>
            <DateText date={pushTime} />
          </div>
        </div>
      )}
    </>
  );
};
