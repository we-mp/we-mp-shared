import { form } from '@cool/cool-ui';
import React, { useEffect, useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { usePersistFn } from 'cool-hooks';

const { DatePicker } = form;
const { RangePicker } = DatePicker;

const todayTimestamp = new Date().getTime();

enum RangeDateMode {
  LAST_7_DAYS,
  LAST_30_DAYS,
  CUSTOM,
}

const list = [
  {
    label: '近7天',
    value: RangeDateMode.LAST_7_DAYS,
  },
  {
    label: '近30天',
    value: RangeDateMode.LAST_30_DAYS,
  },
  {
    label: '自定义',
    value: RangeDateMode.CUSTOM,
  },
];

const TodayDate = dayjs();

export default ({
  containToday = false,
  onChange,
}: {
  containToday?: boolean;
  onChange?: (date: dayjs.Dayjs[]) => void;
}) => {
  const [rangeDate, setRangeDate] = useState(() => [TodayDate.subtract(7, 'day'), TodayDate.subtract(1, 'day')]);
  const [rangeDateMode, setRangeDateMode] = useState<RangeDateMode>(RangeDateMode.LAST_7_DAYS);

  const disabledDate = usePersistFn((date: Dayjs, mode: 'date' | 'month' | 'week' | 'quarter' | 'year') => {
    switch (mode) {
      case 'date':
        return +date >= todayTimestamp;
      default:
        return false;
    }
  });

  useEffect(() => {
    switch (rangeDateMode) {
      case RangeDateMode.LAST_7_DAYS:
        setRangeDate([
          TodayDate.subtract(containToday ? 6 : 7, 'day'),
          TodayDate.subtract(containToday ? 0 : 1, 'day'),
        ]);
        break;

      case RangeDateMode.LAST_30_DAYS:
        setRangeDate([
          TodayDate.subtract(containToday ? 29 : 30, 'day'),
          TodayDate.subtract(containToday ? 0 : 1, 'day'),
        ]);
        break;

      default:
        break;
    }
  }, [containToday, rangeDateMode]);

  useEffect(() => {
    onChange?.(rangeDate);
  }, [onChange, rangeDate]);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <form.Radio.Group
        dataSource={list}
        shape="button"
        value={rangeDateMode}
        onChange={(e: RangeDateMode) => {
          setRangeDateMode(e);
        }}
      />
      <div
        className="ml1n"
        style={{
          background: '#fff',
          display: rangeDateMode === RangeDateMode.CUSTOM ? 'block' : 'none',
        }}
      >
        <RangePicker
          value={rangeDate}
          disabledDate={disabledDate}
          onChange={(value: Array<typeof Dayjs>) => {
            setRangeDate(value);
          }}
        />
      </div>
    </div>
  );
};
