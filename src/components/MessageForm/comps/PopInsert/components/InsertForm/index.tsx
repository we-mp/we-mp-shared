import { Balloon, Icon, form } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';
import React from 'react';
import styles from './index.module.scss';

const { Input, Select } = form;

interface IInsertFormItemInfo {
  label: string;
  tip: string;
  key: string;
  value: string;
  placeholder: string;
  type: 'input' | 'select';
  dataSource?: Array<{ label: string; value: string }>;
}

export interface IInsertFormProps {
  list: IInsertFormItemInfo[];
  onChange: (key: string, value: string) => void;
}

function InsertForm({ list, onChange }: IInsertFormProps) {
  const getFormItem = usePersistFn((item: IInsertFormItemInfo) => {
    switch (item.type) {
      case 'input':
        return (
          <Input
            value={item.value}
            size="medium"
            placeholder={item.placeholder}
            onChange={(val) => {
              onChange(item.key, val);
            }}
          />
        );

      case 'select':
        return (
          <Select
            style={{ width: '200px' }}
            dataSource={item.dataSource}
            value={item.value}
            placeholder={item.placeholder}
            autoWidth={false}
            onChange={(val) => {
              onChange(item.key, val);
            }}
          />
        );

      default:
        return null;
    }
  });

  return (
    <>
      {list.map((item) => {
        return (
          <div key={item.key} className={styles.Container}>
            <div className={styles.Label}>
              <div className={styles.LabelText}>{item.label}</div>
              <Balloon
                trigger={
                  <Icon
                    type="prompt"
                    size="xs"
                    className={styles.LabelTip}
                    style={{ display: item.tip ? 'block' : 'none' }}
                  />
                }
                closable={false}
              >
                {item.tip}
              </Balloon>
            </div>
            <div className={styles.InputArea}>{getFormItem(item)}</div>
          </div>
        );
      })}
    </>
  );
}

export default InsertForm;
