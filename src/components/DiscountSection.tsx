import { Input, Button } from '@alifd/next';
import { useRequestV3 } from 'cool-hooks';
import React from 'react';
import { useState } from 'react';

const DiscountSection = ({ onSubmit }: { onSubmit: (code: string) => Promise<boolean> }) => {
  const [discountCode, setDiscountCode] = useState('');
  const [discountInputVisible, setDiscountInputVisible] = useState(false);
  const { loading, runAsync } = useRequestV3(
    async () => {
      if (await onSubmit(discountCode)) {
        setDiscountInputVisible(false);
      }
    },
    {
      manual: true,
    },
  );

  return (
    <article
      className=" mt-4  md:flex items-center justify-between"
      style={{
        minHeight: 30,
      }}
    >
      <span className="text-gray-500 mr-8 flex-shrink-0 block">折扣码</span>
      <div className="md:mt-0 mt-2 flex-grow md:flex items-center justify-end">
        {discountInputVisible ? (
          <div>
            <Input
              size="small"
              value={discountCode}
              onChange={setDiscountCode}
              autoFocus
              addonAfter={
                <Button size="small" type="primary" loading={loading} onClick={runAsync}>
                  提交
                </Button>
              }
              className="flex-grow"
              style={{
                width: '150px',
              }}
            />
            <Button
              text
              className="ml-3 opacity-50"
              onClick={() => {
                setDiscountInputVisible(false);
              }}
            >
              取消
            </Button>
          </div>
        ) : (
          <>
            {discountCode ? (
              <div className="flex items-center gap-1 md:justify-end ">
                <span className="mr-2">{discountCode}</span>
                <i
                  className="i-ic-round-edit text-base block opacity-50"
                  onClick={() => {
                    setDiscountInputVisible(true);
                  }}
                />
                <i
                  className="i-ic-round-delete text-base block opacity-50"
                  onClick={() => {
                    setDiscountInputVisible(false);
                    setDiscountCode('');
                    onSubmit('');
                  }}
                />
              </div>
            ) : (
              <Button
                type="primary"
                text
                onClick={() => {
                  setDiscountInputVisible(true);
                }}
              >
                + 点击输入
              </Button>
            )}
          </>
        )}
      </div>
    </article>
  );
};

export default DiscountSection;
