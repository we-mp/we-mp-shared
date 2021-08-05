import { IMessageIntervalItem, TimeToSeconds, EMessageIntervalType } from '@/subtree/shared/src/models/Subscribe';
import { Checkbox, Input } from '@alifd/next';
import { Select } from '@cool/cool-ui/lib/form';
import React from 'react';
import styles from './index.module.scss';

function IntervalItem({
  timeOptions,
  item,
  index,
  onPutItem,
}: {
  item: IMessageIntervalItem;
  index: number;
  timeOptions: Array<{ label: string; value: TimeToSeconds }>;
  onPutItem: (item: IMessageIntervalItem) => void;
}) {
  return (
    <div className={styles.Item}>
      <div className={styles.ItemLeft} />
      <div className={styles.ItemRight}>
        <div className={styles.ItemSetting} style={{ marginTop: !index ? 0 : 12 }}>
          <div className={styles.ItemWait}>{index === 0 ? '等待' : '再等'}</div>

          <Input
            htmlType="number"
            style={{ width: '200px' }}
            defaultValue={item.value}
            value={item.value}
            min={0}
            onChange={(value) => {
              onPutItem({
                ...item,
                value,
              });
            }}
            onBlur={() => {
              if (!item.value) {
                onPutItem({
                  ...item,
                  value: 0,
                });
              }
            }}
            addonAfter={
              <Select
                value={item.type}
                onChange={(value) => {
                  onPutItem({
                    ...item,
                    type: value,
                  });
                }}
              >
                {timeOptions.map((timeItem) => {
                  return (
                    <Select.Option key={timeItem.label} value={timeItem.value}>
                      {timeItem.label}
                    </Select.Option>
                  );
                })}
              </Select>
            }
          />
        </div>
        <div className={styles.ItemDesc}>推送第{index + 1}条</div>
      </div>
    </div>
  );
}
function MessageInterval({
  list,
  type,
  timeOptions = [{ label: '秒', value: TimeToSeconds.SECOND }],
  onTypeChange,
  onIntervalPutItem,
}: {
  list: IMessageIntervalItem[];
  type: EMessageIntervalType;
  timeOptions?: Array<{ label: string; value: TimeToSeconds }>;
  onTypeChange: (value: EMessageIntervalType) => void;
  onIntervalPutItem: (itemIdx: number, item: IMessageIntervalItem) => void;
}) {
  return (
    <div className={styles.IntervalBox}>
      <Checkbox
        className="mt2n mb2n"
        style={{ fontSize: 19 }}
        label={<span style={{ color: '#18171c', fontSize: 14, marginLeft: 4 }}>开启延时推送</span>}
        checked={type === EMessageIntervalType.Interval}
        onChange={(checked) => {
          onTypeChange(checked ? EMessageIntervalType.Interval : EMessageIntervalType.ALL);
        }}
      />

      <div style={{ display: type === EMessageIntervalType.Interval ? 'block' : 'none' }} className={styles.List}>
        {list.map((item, index) => {
          return (
            <IntervalItem
              key={item.id}
              item={item}
              index={index}
              timeOptions={timeOptions}
              onPutItem={(intervalItem) => onIntervalPutItem(index, intervalItem)}
            />
          );
        })}
      </div>
    </div>
  );
}
export default MessageInterval;
