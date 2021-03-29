import React, { createContext, useMemo } from 'react';
import type { GroupProps } from '@alifd/next/types/radio';

// Comps
import Article from './comps/Article';

import formStyles from '../../assets/css/form.module.scss';
import { IImageManagerProps } from '../ImageManager';
import { IOfficialAccountCommonMiniProgramItem } from '../../models/OfficialAccount';

type IMessageItem = Wechat.Message.IMessageItem;

export interface IMessageFormProps extends IStoreDispatcher, IStoreState {
  messageList: Wechat.Message.IMessageItem[];
  radioProps?: GroupProps;
}

interface IStoreState {
  /** 是否可预览状态 */
  isPreview: boolean;
  /** 可选择的消息类型 */
  typeOptions: Array<{ label: string; value: Wechat.Message.IMessageItem['msgType'] }>;
  /** 快速选择小程序列表 */
  miniProgramList: IOfficialAccountCommonMiniProgramItem[];
}

interface IStoreDispatcher {
  onAddItem: () => void;
  onPutItem: <T extends IMessageItem>(itemIdx: number, item: T) => void;
  onDeleteItem: (itemIdx: number) => void;
  onChooseImage: (callback: IImageManagerProps['onItemTap']) => void;
  onTypeChange: (itemIdx: number, value: Wechat.Message.IMessageItem['msgType']) => void;
  onMoveUpItem: (itemIdx: number) => void;
  onMoveDownItem: (itemIdx: number) => void;
}

export const messageFormStoreState = createContext<IStoreState>({
  isPreview: false,
  typeOptions: [],
  miniProgramList: [],
});
export const messageFormStoreDispatcher = createContext<IStoreDispatcher>({
  onPutItem: () => {},
  onDeleteItem: () => {},
  onChooseImage: () => {},
  onTypeChange: () => {},
  onAddItem: () => {},
  onMoveUpItem: () => {},
  onMoveDownItem: () => {},
});

export default ({
  isPreview = false,
  messageList = [],
  radioProps,
  typeOptions,
  miniProgramList,
  onAddItem,
  onPutItem,
  onDeleteItem,
  onTypeChange,
  onChooseImage,
  onMoveUpItem,
  onMoveDownItem,
}: IMessageFormProps) => {
  const storeState = useMemo<IStoreState>(() => {
    return {
      isPreview,
      typeOptions,
      miniProgramList,
    };
  }, [isPreview, typeOptions, miniProgramList]);

  const storeDispatcher = useMemo<IStoreDispatcher>(() => {
    return {
      onPutItem,
      onDeleteItem,
      onChooseImage,
      onTypeChange,
      onAddItem,
      onMoveUpItem,
      onMoveDownItem,
    };
  }, [onPutItem, onDeleteItem, onChooseImage, onTypeChange, onAddItem, onMoveUpItem, onMoveDownItem]);

  return (
    <div className="mt2n">
      <messageFormStoreState.Provider value={storeState}>
        <messageFormStoreDispatcher.Provider value={storeDispatcher}>
          {messageList.map((item, itemIdx) => (
            <Article
              item={item}
              // eslint-disable-next-line react/no-array-index-key
              key={itemIdx}
              itemIdx={itemIdx}
              radioProps={radioProps}
            />
          ))}

          <button
            className={formStyles.AddArticleBtn}
            style={{
              display: isPreview ? 'none' : 'block',
            }}
            onClick={onAddItem}
          >
            + 新增推送内容
          </button>
        </messageFormStoreDispatcher.Provider>
      </messageFormStoreState.Provider>
    </div>
  );
};
