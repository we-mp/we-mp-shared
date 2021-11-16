import { Dialog, Button, ButtonProps } from '@cool/cool-ui';
import React, { CSSProperties, forwardRef, PropsWithChildren, ReactElement, ReactNode } from 'react';

// Comps
import OneInputForm from './OneInputForm';

import styles from './index.module.scss';
import { createComponentApi } from 'cool-hooks';

interface FormDialogProps {
  visible?: boolean;
  title?: string;
  desc?: string | ReactElement;
  okProps?: ButtonProps;
  footerRight?: ReactElement;
  cancelProps?: ButtonProps;
  content?: string | ReactNode;
  style?: CSSProperties;
  onClose?: () => void;
}

const FormDialog = ({
  desc,
  title,
  visible = true,
  okProps,
  children,
  content,
  cancelProps,
  footerRight,
  style,
  onClose,
}: PropsWithChildren<FormDialogProps>) => {
  return (
    <Dialog
      closeMode={['esc', 'mask']}
      footer={
        <footer className={styles.Footer}>
          <div className={styles.FooterRight}>{footerRight}</div>
          <div className={styles.FooterLeft}>
            <Button className={styles.FooterBtn} type="secondary" {...cancelProps}>
              {cancelProps?.children ?? '取 消'}
            </Button>
            <Button type="primary" className={styles.FooterBtn} {...okProps}>
              {okProps?.children ?? '确 定'}
            </Button>
          </div>
        </footer>
      }
      className="next-dialog-no-padding"
      onClose={onClose}
      visible={visible}
    >
      <div className={styles.Container} style={style}>
        <header className={styles.Header}>
          <b className={styles.HeaderTitle}>{title}</b>
          {desc && <div className={styles.HeaderDesc}>{desc}</div>}
        </header>
        <div className={styles.Content}>
          {children}
          {content}
        </div>
      </div>
    </Dialog>
  );
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const FormDialogRef = forwardRef<{ close: () => void }, PropsWithChildren<FormDialogProps>>((props, ref) => {
  return <FormDialog {...props} />;
});

FormDialog.OneInputForm = OneInputForm;

export const FormDialogApi = createComponentApi(FormDialogRef);

export default FormDialog;
