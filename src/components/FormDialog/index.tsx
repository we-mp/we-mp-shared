import { Dialog, Button, ButtonProps, form } from '@cool/cool-ui';
import React, { PropsWithChildren, ReactElement, useState } from 'react';

import styles from './index.module.scss';

const OneInputForm = ({
  label,
  placeholder,
  onChange,
}: {
  label?: string;
  placeholder?: string;
  onChange?: (e: string) => void;
}) => {
  return (
    <div
      style={{
        margin: '0 24px 24px',
        padding: '16px',
        border: '1px solid #ebeced',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgb(0 0 0 / 3%)',
      }}
    >
      <b
        style={{
          display: 'block',
          fontSize: '12px',
          fontWeight: 'normal',
        }}
        className="c-sec"
      >
        {label}
      </b>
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

function FormDialog({
  desc,
  title,
  okProps,
  children,
  cancelProps,
  footerRight,
  onClose,
}: PropsWithChildren<{
  title?: string;
  desc?: string | ReactElement;
  okProps?: ButtonProps;
  footerRight?: ReactElement;
  cancelProps?: ButtonProps;
  onClose?: () => void;
}>) {
  return (
    <Dialog
      closeMode={['esc', 'mask']}
      footer={
        <footer className={styles.Footer}>
          <div className={styles.FooterRight}>{footerRight}</div>
          <div className={styles.FooterLeft}>
            <Button size="large" type="primary" className={styles.FooterBtn} {...okProps}>
              {okProps?.children ?? '确 定'}
            </Button>
            <Button size="large" className={styles.FooterBtn} type="secondary" {...cancelProps}>
              {cancelProps?.children ?? '取 消'}
            </Button>
          </div>
        </footer>
      }
      className="next-dialog-no-padding"
      onClose={onClose}
      visible
    >
      <div className={styles.Container}>
        <header className={styles.Header}>
          <b className={styles.HeaderTitle}>{title}</b>
          {desc && <div className={styles.HeaderDesc}>{desc}</div>}
        </header>
        <div className={styles.Content}>{children}</div>
      </div>
    </Dialog>
  );
}

FormDialog.OneInputForm = OneInputForm;

export default FormDialog;
