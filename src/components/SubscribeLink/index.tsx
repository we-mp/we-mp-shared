import { Button } from '@cool/cool-ui';
import { Input, Radio, Select } from '@cool/cool-ui/lib/form';
import { useDebounceFn } from 'cool-hooks';
import React from 'react';
import { IOfficialAccountCommonMiniProgramItem } from '../../models/OfficialAccount';

export enum ISubscribeLinkType {
  MiniProgram = 'miniProgram',
  Page = 'page',
}

const inputBaseProps = {
  className: 'mt2n',
  style: { display: 'block', width: '100%' },
};

function SubscribeLink({
  isPreview,
  radioOptions,
  type,
  appid,
  pagePath,
  url,
  miniList,
  onTypeChange,
  onAppidChange,
  onPagePathChange,
  onUrlChange,
  onSetRedLink,
}: {
  isPreview: boolean;
  radioOptions: Array<{ label: string; value: ISubscribeLinkType }>;
  type: ISubscribeLinkType;
  appid?: string;
  pagePath?: string;
  url?: string;
  miniList: IOfficialAccountCommonMiniProgramItem[];
  onTypeChange?: (type: ISubscribeLinkType) => void;
  onAppidChange?: (appid: string) => void;
  onPagePathChange?: (pagePath: string) => void;
  onUrlChange?: (url: string) => void;
  onSetRedLink?: () => void;
}) {
  const { run: handleInputAppid } = useDebounceFn(
    (inputAppid: string) => {
      onAppidChange?.(inputAppid.replace(/\s/g, ''));
    },
    {
      wait: 500,
    },
  );

  return (
    <>
      <Radio.Group
        shape="button"
        dataSource={radioOptions}
        value={type}
        // @ts-ignore Fusion类型错误
        isPreview={isPreview}
        className="next-radio-group-full mt2n mb2n"
        onChange={onTypeChange}
      />

      {type === ISubscribeLinkType.MiniProgram && (
        <>
          <Select
            {...inputBaseProps}
            showSearch
            isPreview={isPreview}
            value={appid}
            dataSource={miniList.map((item) => ({
              label: `${item.nickname}(${item.appid})`,
              value: item.appid,
            }))}
            placeholder="请选择小程序appId"
            menuProps={{
              footer: (
                <div className="pl3n mt1n" style={{ borderTop: '1px solid #e9e7eb', opacity: 0.5 }}>
                  仅展示已关联的小程序
                </div>
              ),
            }}
            onSearch={handleInputAppid}
            onChange={onAppidChange}
          />

          <Input
            {...inputBaseProps}
            // @ts-ignore isPreview 类型缺失
            isPreview={isPreview}
            value={pagePath}
            placeholder="填写小程序路径"
            onChange={onPagePathChange}
          />
        </>
      )}

      {type === ISubscribeLinkType.Page && (
        <>
          <Input.TextArea
            {...inputBaseProps}
            // @ts-ignore isPreview 类型缺失
            isPreview={isPreview}
            value={url}
            placeholder="填写网页地址，留空则不跳转"
            onChange={onUrlChange}
          />
          <div
            style={{ display: onSetRedLink && !isPreview ? 'flex' : 'none', alignItems: 'center', paddingTop: '12px' }}
          >
            <div style={{ fontSize: '12px', color: '#a2a6ad', marginRight: '12px' }}>点击插入</div>
            <Button.Group size="small">
              <Button
                onClick={() => {
                  onSetRedLink?.();
                }}
              >
                插入红包方案链接
              </Button>
            </Button.Group>
          </div>
        </>
      )}
    </>
  );
}

export default SubscribeLink;
