import { Balloon } from '@alifd/next';
import { BalloonProps } from '@alifd/next/types/balloon';
import React, { PropsWithChildren, useMemo, useState } from 'react';
import { form, Button } from '@cool/cool-ui';
import styles from './index.module.scss';

const { Input } = form;

type PopInsetType = 'link' | 'miniProgram';

export interface PopInsertProps extends BalloonProps {
  insertType?: PopInsetType;
  onInsert: (insertResult: string) => void;
}

function Link({ onInsert }: { onInsert: (insert: string) => void }) {
  const [input, setInput] = useState({
    text: '',
    link: '',
  });

  const resultLink = useMemo(() => {
    return `<a href="${input.link}">${input.text}</a>`;
  }, [input]);

  return (
    <div className={styles.Container}>
      <div className={styles.LeftInput}>
        <div className={styles.LeftInputLine}>
          <div className={styles.LeftInputLabel}>文本</div>
          <div className={styles.LeftInputBox}>
            <Input
              value={input.text}
              size="medium"
              placeholder="输入文本"
              className={styles.InputBox}
              onChange={(value) =>
                setInput((preInput) => ({
                  ...preInput,
                  text: value,
                }))
              }
            />
          </div>
        </div>

        <div className={styles.LeftInputLine}>
          <div className={styles.LeftInputLabel}>链接</div>
          <div className={styles.LeftInputBox}>
            <Input
              value={input.link}
              size="medium"
              placeholder="粘贴或输入链接"
              className={styles.InputBox}
              onChange={(value) =>
                setInput((preInput) => ({
                  ...preInput,
                  link: value,
                }))
              }
            />
          </div>
        </div>
      </div>

      <div className={styles.RightBtn}>
        <Button size="medium" type="primary" onClick={() => onInsert(resultLink)}>
          插入
        </Button>
      </div>
    </div>
  );
}

function MiniProgramLink({ onInsert }: { onInsert: (insert: string) => void }) {
  const [input, setInput] = useState({
    text: '',
    appid: '',
    appPath: '',
  });

  const resultLink = useMemo(() => {
    return `<a data-miniprogram-appid="${input.appid}" data-miniprogram-path="${input.appPath}" href="">${input.text}</a>`;
  }, [input]);

  return (
    <div className={styles.Container}>
      <div className={styles.LeftInput}>
        <div className={styles.LeftInputLine}>
          <div className={styles.LeftInputLabel}>文本</div>
          <div className={styles.LeftInputBox}>
            <Input
              value={input.text}
              size="medium"
              placeholder="输入文本"
              className={styles.InputBox}
              onChange={(value) =>
                setInput((preInput) => ({
                  ...preInput,
                  text: value,
                }))
              }
            />
          </div>
        </div>

        <div className={styles.LeftInputLine}>
          <div className={styles.LeftInputLabel}>小程序AppId</div>
          <div className={styles.LeftInputBox}>
            <Input
              value={input.appid}
              size="medium"
              placeholder="输入小程序AppId"
              className={styles.InputBox}
              onChange={(value) =>
                setInput((preInput) => ({
                  ...preInput,
                  appid: value,
                }))
              }
            />
          </div>
        </div>

        <div className={styles.LeftInputLine}>
          <div className={styles.LeftInputLabel}>小程序路径</div>
          <div className={styles.LeftInputBox}>
            <Input
              value={input.appPath}
              size="medium"
              placeholder="输入小程序路径"
              className={styles.InputBox}
              onChange={(value) =>
                setInput((preInput) => ({
                  ...preInput,
                  appPath: value,
                }))
              }
            />
          </div>
        </div>
      </div>

      <div className={styles.RightBtn}>
        <Button size="medium" type="primary" onClick={() => onInsert(resultLink)}>
          插入
        </Button>
      </div>
    </div>
  );
}

function PopInsert({ insertType = 'link', onInsert, ...props }: PropsWithChildren<PopInsertProps>) {
  const [visible, setVisible] = useState(false);

  return (
    <Balloon
      trigger={props.children}
      triggerType="click"
      closable={false}
      visible={visible}
      needAdjust
      onVisibleChange={(isVisible) => {
        setVisible(isVisible);
      }}
      align="t"
      offset={[0, -12]}
      popupStyle={{ maxWidth: '400px' }}
      {...props}
    >
      {insertType === 'link' && (
        <Link
          onInsert={(value) => {
            onInsert(value);
            setVisible(false);
          }}
        />
      )}
      {insertType === 'miniProgram' && (
        <MiniProgramLink
          onInsert={(value) => {
            onInsert(value);
            setVisible(false);
          }}
        />
      )}
    </Balloon>
  );
}

export default PopInsert;
