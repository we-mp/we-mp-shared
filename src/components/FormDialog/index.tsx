import { Dialog, Button, ButtonProps } from '@cool/cool-ui';
import React, { PropsWithChildren, ReactElement } from 'react';

// Comps
import OneInputForm from './OneInputForm';

import styles from './index.module.scss';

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
