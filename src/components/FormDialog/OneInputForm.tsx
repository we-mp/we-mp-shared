import React from 'react';
import { form } from '@cool/cool-ui';

import styles from './index.module.scss';

export default ({
  label,
  placeholder,
  onChange,
}: {
  label?: string;
  placeholder?: string;
  onChange?: (e: string) => void;
}) => {
  return (
    <div className={styles.Form}>
      <span className={styles.FormLabel}>{label}</span>
      <form.Input
        placeholder={placeholder}
        size="large"
        style={{ width: '100%' }}
        className="mt1n mb1n"
        autoFocus
        onChange={onChange}
      />
    </div>
  );
};
