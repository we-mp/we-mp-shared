import { Balloon, Icon, form } from '@cool/cool-ui';
import { InputProps } from '@alifd/next/types/input';

import React from 'react';
import styles from './index.module.scss';

const { Input } = form;

function InsertInput({
  label,
  tip,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  tip: string;
  value: InputProps['value'];
  placeholder: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className={styles.Container}>
      <div className={styles.Label}>
        <div className={styles.LabelText}>{label}</div>
        <Balloon
          trigger={
            <Icon type="prompt" size="xs" className={styles.LabelTip} style={{ display: tip ? 'block' : 'none' }} />
          }
          closable={false}
        >
          {tip}
        </Balloon>
      </div>
      <div className={styles.InputBox}>
        <Input value={value} size="medium" placeholder={placeholder} onChange={onChange} />
      </div>
    </div>
  );
}

export default InsertInput;
