import { Button, Dialog } from '@alifd/next';
import React, { useState } from 'react';

interface IProps {
  onCancel?: () => void;
  onOk?: () => void;
  title?: string;
  content?: string;
}
const Content = ({ onCancel, onOk, title, content }: IProps) => {
  const [isOkLoading, setIsOkLoading] = useState(false);

  return (
    <div className="text-center p-5">
      <div className=" mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-500">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className=" h-6 w-6 ">
          <path
            fill="currentColor"
            d="M5 21V6H4V4h5V3h6v1h5v2h-1v15Zm2-2h10V6H7Zm2-2h2V8H9Zm4 0h2V8h-2ZM7 6v13Z"
          ></path>
        </svg>
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-900">{title ?? '删除记录'}</h3>
        <div className="mt-2 text-sm text-gray-500">{content ?? '请确认是否删除?'}</div>
      </div>
      <footer className="flex items-center mt-6">
        <Button onClick={onCancel} className="w-full">
          取 消
        </Button>
        <Button
          warning
          type="primary"
          className="w-full ml-3"
          loading={isOkLoading}
          disabled={isOkLoading}
          onClick={async () => {
            try {
              setIsOkLoading(true);
              await onOk?.();
            } catch (err) {
              throw new Error(err);
            } finally {
              setIsOkLoading(false);
            }
          }}
        >
          删 除
        </Button>
      </footer>
    </div>
  );
};
const deleteConfirm: (props?: IProps) => Promise<boolean> = ({ onOk, ...props } = {}) => {
  return new Promise((resolve) => {
    const inst = Dialog.show({
      content: (
        <Content
          {...props}
          onCancel={() => {
            inst.hide();
            resolve(false);
          }}
          onOk={async () => {
            await onOk?.();
            resolve(true);
            inst.hide();
          }}
        />
      ),
      closeMode: [],
      footer: false,
      v2: true,
      width: 320,
      className: 'next-no-padding',
    });
  });
};

export default deleteConfirm;
