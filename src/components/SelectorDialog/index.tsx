import { Dialog, Button } from '@cool/cool-ui';
import React, { PropsWithChildren, ReactElement, useEffect, useRef } from 'react';

import styles from './index.module.scss';

function SelectorDialog({
  footerRight,
  aside,
  asideTop,
  children,
}: PropsWithChildren<{
  asideTop?: ReactElement;
  aside?: ReactElement;
  footerRight?: ReactElement;
}>) {
  const dialogSelector = useRef<null | HTMLDivElement>(null);

  useEffect(() => {
    dialogSelector.current?.parentNode?.style.height = dialogSelector.current?.parentNode?.style.maxHeight;
  }, []);

  return (
    <Dialog
      closeMode={['esc', 'mask']}
      footer={
        <footer className={styles.Footer}>
          <div className={styles.FooterRight}>
            {footerRight}
            <div className={styles.ChoseInfo}>
              <span className={styles.ChoseInfoTitle}>已选择 2个</span>
              <ul className={styles.ChoseInfoList}>
                <li className={styles.ChoseInfoItem} />
                <li className={styles.ChoseInfoItem} />
                <li className={styles.ChoseInfoItem} />
              </ul>
            </div>
          </div>
          <div className={styles.FooterLeft}>
            <Button size="large" type="primary" className={styles.FooterBtn}>
              确 定
            </Button>
            <Button size="large" className={styles.FooterBtn} type="secondary">
              取 消
            </Button>
          </div>
        </footer>
      }
      className="next-dialog-no-padding"
      visible
    >
      <div className={styles.Selector} ref={dialogSelector}>
        <div className={styles.Aside}>
          {asideTop !== undefined ? <div className={styles.AsideTop}>{asideTop}</div> : null}
          <div className={`${styles.AsideContent} scroll-bar-pretty`}>{aside}</div>
        </div>
        <div className={styles.Container}>
          <header className={styles.Header}>
            <b className={styles.HeaderTitle}>公众号选择器</b>
          </header>
          <div className={styles.Content}>{children}</div>
        </div>
      </div>
    </Dialog>
  );
}

export default SelectorDialog;
