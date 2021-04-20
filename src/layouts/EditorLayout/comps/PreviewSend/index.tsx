import FormDialog from '@/subtree/shared/src/components/FormDialog';
import { form } from '@cool/cool-ui';
import React, { PropsWithChildren, useState } from 'react';
import styles from './index.module.scss';

const { Input } = form;

function PreviewSend({
  onSubmit,
  onCancel,
}: PropsWithChildren<{ onSubmit?: (name: string) => void; onCancel?: () => void }>) {
  const [name, setName] = useState('');

  return (
    <FormDialog
      title="发送到手机预览"
      desc="预览功能仅用于公众号查看文章效果，不适合公众传播，预览链接将在短时间失效"
      okProps={{
        children: '发送预览',
        onClick: () => onSubmit && onSubmit(name),
      }}
      cancelProps={{
        onClick: () => onCancel && onCancel(),
      }}
    >
      <div className={styles.Container}>
        <b className={styles.Title}>预览用户</b>
        <Input
          value={name}
          name="previewWechatAccount"
          size="large"
          autoComplete="on"
          className="mt1n mb1n"
          style={{ width: '100%' }}
          placeholder="请输入个人微信号"
          onChange={(e) => {
            setName(e);
          }}
          autoFocus
        />
      </div>
    </FormDialog>
  );
}

export default PreviewSend;
