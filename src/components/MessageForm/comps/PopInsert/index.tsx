import React, { PropsWithChildren, useMemo, useState } from 'react';
import { Button, Balloon, BalloonProps, Message } from '@cool/cool-ui';
import styles from './index.module.scss';
import InsertForm, { IInsertFormProps } from './components/InsertForm';

type PopInsetType = 'link' | 'miniProgram' | 'interactiveLink' | 'activeLink' | 'iosActiveLink' | 'customVariable';

export interface PopInsertProps extends BalloonProps {
  insertType?: PopInsetType;
  onInsert: (insertResult: string) => void;
}

const LinkConfigList: IInsertFormProps['list'] = [
  {
    label: '文本',
    tip: '',
    placeholder: '输入文本',
    key: 'text',
    type: 'input',
    value: '',
  },
  {
    label: '链接',
    tip: '',
    placeholder: '粘贴或输入链接',
    key: 'link',
    type: 'input',
    value: '',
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
        <InsertForm
          list={LinkConfigList.map((item) => ({ ...item, value: input[item.key] }))}
          onChange={(key, value) => {
            setInput((preInput) => ({
              ...preInput,
              [key]: value,
            }));
          }}
        />
      </div>

      <div className={styles.RightBtn}>
        <Button size="medium" type="primary" onClick={() => onInsert(resultLink)}>
          插入
        </Button>
      </div>
    </div>
  );
}

const MiniProgramLinkConfigList: IInsertFormProps['list'] = [
  {
    label: '文本',
    tip: '',
    placeholder: '输入文本',
    key: 'text',
    value: '',
    type: 'input',
  },
  {
    label: '小程序AppId',
    tip: '',
    placeholder: '输入小程序AppId',
    key: 'appid',
    value: '',
    type: 'input',
  },
  {
    label: '小程序路径',
    tip: '',
    placeholder: '输入小程序路径',
    key: 'appPath',
    value: '',
    type: 'input',
  },
  {
    label: '备用网址',
    tip: '可选，旧版(极少数)微信客户端无法打开小程序时跳转的地址',
    placeholder: '请输入备用网址，以http://或https://开头',
    key: 'url',
    value: '',
    type: 'input',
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
        <InsertForm
          list={MiniProgramLinkConfigList.map((item) => ({ ...item, value: input[item.key] }))}
          onChange={(key, value) => {
            setInput((preInput) => ({
              ...preInput,
              [key]: value,
            }));
          }}
        />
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

const InteractiveLinkConfigList: IInsertFormProps['list'] = [
  {
    label: '文本',
    tip: '',
    placeholder: '输入文本',
    key: 'text',
    value: '',
    type: 'input',
  },
  {
    label: '回复文本',
    tip: '',
    placeholder: '输入回复文本',
    key: 'replyText',
    value: '',
    type: 'input',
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
          <InsertForm
            list={InteractiveLinkConfigList.map((item) => ({ ...item, value: input[item.key] }))}
            onChange={(key, value) => {
              setInput((preInput) => ({
                ...preInput,
                [key]: value,
              }));
            }}
          />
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

const ActiveLinkConfigList: IInsertFormProps['list'] = [
  {
    label: '文本',
    tip: '',
    placeholder: '输入文本',
    key: 'text',
    value: '',
    type: 'input',
  },
  {
    label: '回复文本',
    tip: '',
    placeholder: '输入回复文本',
    key: 'replyText',
    value: '',
    type: 'input',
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
          <InsertForm
            list={ActiveLinkConfigList.map((item) => ({ ...item, value: input[item.key] }))}
            onChange={(key, value) => {
              setInput((preInput) => ({
                ...preInput,
                [key]: value,
              }));
            }}
          />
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

const IOSActiveLinkConfigList: IInsertFormProps['list'] = [
  {
    label: '文本',
    tip: '',
    placeholder: '输入文本',
    key: 'text',
    value: '',
    type: 'input',
  },
  {
    label: '回复文本',
    tip: '',
    placeholder: '输入回复文本',
    key: 'replyText',
    value: '',
    type: 'input',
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
          <InsertForm
            list={IOSActiveLinkConfigList.map((item) => ({ ...item, value: input[item.key] }))}
            onChange={(key, value) => {
              setInput((preInput) => ({
                ...preInput,
                [key]: value,
              }));
            }}
          />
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

const CustomVariableConfigList: IInsertFormProps['list'] = [
  {
    label: '变量',
    tip: '',
    placeholder: '请选择变量',
    key: 'variable',
    value: '',
    type: 'select',
    dataSource: [
      {
        label: '饿了么赏金均单收入最高inviteId',
        value: '{{.EleInviteId}} ',
      },
      {
        label: '饿了么赏金分发inviteId',
        value: '{{.AutoEleInviteId}} ',
      },
    ],
  },
  // {
  //   label: '默认值',
  //   tip: '',
  //   placeholder: '请输入默认值',
  //   key: 'defaultValue',
  //   value: '',
  //   type: 'input',
  // },
];

function CustomVariable({ onInsert }: { onInsert: (insert: string) => void }) {
  const [input, setInput] = useState({
    variable: '',
    defaultValue: '',
  });

  const resultLink = useMemo(() => {
    return `${input.variable.replace('}}', `|${input.defaultValue}}}`)}`;
  }, [input]);

  return (
    <div>
      <div style={{ display: 'flex' }}>
        <div className={styles.LeftInput}>
          <InsertForm
            list={CustomVariableConfigList.map((item) => ({ ...item, value: input[item.key] }))}
            onChange={(key, value) => {
              setInput((preInput) => ({
                ...preInput,
                [key]: value,
              }));
            }}
          />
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

  const children = useMemo(() => {
    const handleInsert = (value) => {
      onInsert(value);
      setVisible(false);
    };

    switch (insertType) {
      case 'link':
        return <Link onInsert={handleInsert} />;

      case 'miniProgram':
        return <MiniProgramLink onInsert={handleInsert} />;

      case 'interactiveLink':
        return <InteractiveLink onInsert={handleInsert} />;

      case 'activeLink':
        return <ActiveLink onInsert={handleInsert} />;

      case 'iosActiveLink':
        return <IOSActiveLink onInsert={handleInsert} />;

      case 'customVariable':
        return <CustomVariable onInsert={handleInsert} />;

      default:
        return null;
    }
  }, [insertType, onInsert]);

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
      {children}
    </Balloon>
  );
}

export default PopInsert;
