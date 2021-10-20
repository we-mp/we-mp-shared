import React, { PropsWithChildren, useMemo, useState } from 'react';
import { Button, Balloon, BalloonProps, Message } from '@cool/cool-ui';
import styles from './index.module.scss';
import InsertInput from './components/InsertInput';

type PopInsetType = 'link' | 'miniProgram' | 'interactiveLink' | 'activeLink' | 'iosActiveLink';

export interface PopInsertProps extends BalloonProps {
  insertType?: PopInsetType;
  onInsert: (insertResult: string) => void;
}

const LinkConfigList = [
  {
    id: 1,
    label: '文本',
    tip: '',
    placeholder: '输入文本',
    key: 'text',
  },
  {
    id: 2,
    label: '链接',
    tip: '',
    placeholder: '粘贴或输入链接',
    key: 'link',
  },
];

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
        {LinkConfigList.map((item) => {
          return (
            <InsertInput
              key={item.id}
              label={item.label}
              tip={item.tip}
              value={input[item.key]}
              placeholder={item.placeholder}
              onChange={(value) => {
                setInput((preInput) => ({
                  ...preInput,
                  [item.key]: value,
                }));
              }}
            />
          );
        })}
      </div>

      <div className={styles.RightBtn}>
        <Button size="medium" type="primary" onClick={() => onInsert(resultLink)}>
          插入
        </Button>
      </div>
    </div>
  );
}

const MiniProgramLinkConfigList = [
  {
    id: 1,
    label: '文本',
    tip: '',
    placeholder: '输入文本',
    key: 'text',
  },
  {
    id: 2,
    label: '小程序AppId',
    tip: '',
    placeholder: '输入小程序AppId',
    key: 'appid',
  },
  {
    id: 3,
    label: '小程序路径',
    tip: '',
    placeholder: '输入小程序路径',
    key: 'appPath',
  },
  {
    id: 4,
    label: '备用网址',
    tip: '可选，旧版(极少数)微信客户端无法打开小程序时跳转的地址',
    placeholder: '请输入备用网址，以http://或https://开头',
    key: 'url',
  },
];

function MiniProgramLink({ onInsert }: { onInsert: (insert: string) => void }) {
  const [input, setInput] = useState({
    text: '',
    appid: '',
    appPath: '',
    url: '',
  });

  const resultLink = useMemo(() => {
    return `<a data-miniprogram-appid="${input.appid.replace(/ /g, '')}" data-miniprogram-path="${
      input.appPath
    }" href="${input.url}">${input.text}</a>`;
  }, [input]);

  return (
    <div className={styles.Container}>
      <div className={styles.LeftInput}>
        {MiniProgramLinkConfigList.map((item) => {
          return (
            <InsertInput
              key={item.id}
              label={item.label}
              tip={item.tip}
              value={input[item.key]}
              placeholder={item.placeholder}
              onChange={(value) => {
                setInput((preInput) => ({
                  ...preInput,
                  [item.key]: value,
                }));
              }}
            />
          );
        })}
      </div>

      <div className={styles.RightBtn}>
        <Button
          size="medium"
          type="primary"
          onClick={() => {
            if (input.appid === '') {
              Message.warning({
                title: '小程序AppId不能为空',
                className: 'message-filled',
              });
              return;
            }
            onInsert(resultLink);
          }}
        >
          插入
        </Button>
      </div>
    </div>
  );
}

const InteractiveLinkConfigList = [
  {
    id: 1,
    label: '文本',
    tip: '',
    placeholder: '输入文本',
    key: 'text',
  },
  {
    id: 2,
    label: '回复文本',
    tip: '',
    placeholder: '输入回复文本',
    key: 'replyText',
  },
];

function InteractiveLink({ onInsert }: { onInsert: (insert: string) => void }) {
  const [input, setInput] = useState({
    text: '',
    replyText: '',
  });

  const resultLink = useMemo(() => {
    return `<a href='weixin://bizmsgmenu?msgmenuid=0&msgmenucontent=${input.replyText}'>${input.text}</a>`;
  }, [input]);

  return (
    <div>
      <div className={styles.Tips}>点击后可触发关键词回复效果，已无促活效果</div>
      <div style={{ display: 'flex' }}>
        <div className={styles.LeftInput}>
          {InteractiveLinkConfigList.map((item) => {
            return (
              <InsertInput
                key={item.id}
                label={item.label}
                tip={item.tip}
                value={input[item.key]}
                placeholder={item.placeholder}
                onChange={(value) => {
                  setInput((preInput) => ({
                    ...preInput,
                    [item.key]: value,
                  }));
                }}
              />
            );
          })}
        </div>

        <div className={styles.RightBtn}>
          <Button size="medium" type="primary" onClick={() => onInsert(resultLink)}>
            插入
          </Button>
        </div>
      </div>
    </div>
  );
}

const ActiveLinkConfigList = [
  {
    id: 1,
    label: '文本',
    tip: '',
    placeholder: '输入文本',
    key: 'text',
  },
  {
    id: 2,
    label: '回复文本',
    tip: '',
    placeholder: '输入回复文本',
    key: 'replyText',
  },
];

function ActiveLink({ onInsert }: { onInsert: (insert: string) => void }) {
  const [input, setInput] = useState({
    text: '',
    replyText: '',
  });

  const resultLink = useMemo(() => {
    return `<a href='weixin://bizmsgmenu?msgmenucontent=${input.replyText}&msgmenuid=+++'>${input.text}</a>`;
  }, [input]);

  return (
    <div>
      <div className={styles.Tips}>仅对安卓用户有效，点击后可触发关键词回复及促活效果</div>
      <div style={{ display: 'flex' }}>
        <div className={styles.LeftInput}>
          {ActiveLinkConfigList.map((item) => {
            return (
              <InsertInput
                key={item.id}
                label={item.label}
                tip={item.tip}
                value={input[item.key]}
                placeholder={item.placeholder}
                onChange={(value) => {
                  setInput((preInput) => ({
                    ...preInput,
                    [item.key]: value,
                  }));
                }}
              />
            );
          })}
        </div>

        <div className={styles.RightBtn}>
          <Button size="medium" type="primary" onClick={() => onInsert(resultLink)}>
            插入
          </Button>
        </div>
      </div>
    </div>
  );
}

const IOSActiveLinkConfigList = [
  {
    id: 1,
    label: '文本',
    tip: '',
    placeholder: '输入文本',
    key: 'text',
  },
  {
    id: 2,
    label: '回复文本',
    tip: '',
    placeholder: '输入回复文本',
    key: 'replyText',
  },
];

function IOSActiveLink({ onInsert }: { onInsert: (insert: string) => void }) {
  const [input, setInput] = useState({
    text: '',
    replyText: '',
  });

  const resultLink = useMemo(() => {
    return `<a href='weixin://bizmsgmenu?msgmenucontent=${input.replyText}&msgmenuid= '>${input.text}</a>`;
  }, [input]);

  return (
    <div>
      <div className={styles.Tips}>仅对IOS用户有效，点击后可触发关键词回复及促活效果</div>
      <div style={{ display: 'flex' }}>
        <div className={styles.LeftInput}>
          {IOSActiveLinkConfigList.map((item) => {
            return (
              <InsertInput
                key={item.id}
                label={item.label}
                tip={item.tip}
                value={input[item.key]}
                placeholder={item.placeholder}
                onChange={(value) => {
                  setInput((preInput) => ({
                    ...preInput,
                    [item.key]: value,
                  }));
                }}
              />
            );
          })}
        </div>

        <div className={styles.RightBtn}>
          <Button size="medium" type="primary" onClick={() => onInsert(resultLink)}>
            插入
          </Button>
        </div>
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
      {insertType === 'interactiveLink' && (
        <InteractiveLink
          onInsert={(value) => {
            onInsert(value);
            setVisible(false);
          }}
        />
      )}
      {insertType === 'activeLink' && (
        <ActiveLink
          onInsert={(value) => {
            onInsert(value);
            setVisible(false);
          }}
        />
      )}
      {insertType === 'iosActiveLink' && (
        <IOSActiveLink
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
