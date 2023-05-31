import React, { forwardRef, PropsWithChildren, useState } from 'react';
import { Dialog, Message } from '@cool/cool-ui';
import { createComponentApi } from 'cool-hooks';

interface IProps {
  errors: Array<{ id: number; headImg: string; nickname: string; fail: string }>;
  onClose?: () => void;
}

function OfficialErrorsPopup({ errors, onClose }: IProps) {
  const [visible, setVisible] = useState(true);
  return (
    <Dialog
      visible={visible}
      title="错误信息"
      closeMode={['close', 'mask', 'esc']}
      footer={false}
      afterClose={onClose}
      onClose={() => {
        setVisible(false);
      }}
    >
      <ul
        // className="-mt2n"
        style={{
          width: '400px',
        }}
      >
        {errors.map((childItem) => (
          <li
            key={childItem.id}
            className="mb3n"
            style={{
              borderBottom: '1px solid #f8f7fb',
            }}
          >
            <span className="flex flex-y-center mb1n">
              <i
                className="avatar3n mr1n"
                style={{
                  backgroundImage: `url(${childItem.headImg})`,
                  backgroundColor: '#f8f7fb',
                }}
              />
              <b>{childItem.nickname}</b>
            </span>
            <Message type="error">{childItem.fail}</Message>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}

const FormDialogRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>(
  (props: PropsWithChildren<IProps>, ref) => {
    return <OfficialErrorsPopup {...props} />;
  },
);

export const OfficialErrorsPopupApi = createComponentApi(FormDialogRef);

export default OfficialErrorsPopup;
