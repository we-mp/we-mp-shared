import { Dialog, Button, DialogProps } from '@cool/cool-ui';
import React, { CSSProperties, PropsWithChildren, ReactElement, useCallback } from 'react';

import styles from './index.module.scss';

function initHeight(dialogSelector: HTMLDivElement, times = 0) {
  if (times > 5) return;

  const parentNode = dialogSelector.parentNode! as HTMLDivElement;
  if (parentNode.style.maxHeight) {
    parentNode.style.height = parentNode.style.maxHeight;
  } else {
    setTimeout(() => {
      initHeight(dialogSelector, times + 1);
    }, 100);
  }
}

function SelectorDialog({
  footerRight,
  aside,
  title,
  asideTop,
  children,
  headerRight,
  dialogProps,
  visible = true,
  selectorStyle,
  onSubmit,
  onCancel,
  afterClose,
}: PropsWithChildren<{
  visible?: boolean;
  title?: string;
  asideTop?: ReactElement;
  aside?: ReactElement;
  footerRight?: ReactElement;
  headerRight?: ReactElement;
  dialogProps?: DialogProps;
  selectorStyle?: CSSProperties;
  onSubmit?: () => void;
  onCancel?: () => void;
  afterClose?: () => void;
}>) {
  const selectorRef = useCallback((node: HTMLDivElement) => {
    if (!node) return;
    initHeight(node);
  }, []);

  return (
    <Dialog
      closeMode={['esc', 'mask']}
      footer={
        <footer className={styles.Footer}>
          <div className={styles.FooterRight}>{footerRight}</div>
          <div className={styles.FooterLeft}>
            <Button size="large" type="primary" className={styles.FooterBtn} onClick={onSubmit}>
              确 定
            </Button>
            <Button size="large" className={styles.FooterBtn} type="secondary" onClick={onCancel}>
              取 消
            </Button>
          </div>
        </footer>
      }
      className="next-dialog-no-padding"
      onClose={onCancel}
      visible={visible}
      isFullScreen
      shouldUpdatePosition
      afterClose={afterClose}
      animation={{ in: 'zoomIn', out: 'zoomOut' }}
      {...dialogProps}
    >
      <div className={styles.Selector} style={selectorStyle} ref={selectorRef}>
        {asideTop === undefined && aside === undefined ? null : (
          <div className={styles.Aside}>
            {asideTop !== undefined ? <div className={styles.AsideTop}>{asideTop}</div> : null}
            <div className={`${styles.AsideContent} scroll-bar-pretty`}>{aside}</div>
          </div>
        )}

        <div className={styles.Container}>
          {title === undefined && headerRight === undefined ? null : (
            <header className={styles.Header}>
              <b className={styles.HeaderTitle}>{title}</b>
              {headerRight}
            </header>
          )}
          <div className={styles.Content}>{children}</div>
        </div>
      </div>
    </Dialog>
  );
}

export default SelectorDialog;
