import { GroupProps } from '@cool/cool-ui/lib/form';
import React, { createContext, PropsWithChildren, useMemo } from 'react';

import { IImageManagerProps } from '../ImageManager';
import { IOfficialAccountCommonMiniProgramItem } from '../../models/OfficialAccount';
import { IMpNewsManagerProps } from '../MpNewsManager';
import { Wechat } from 'wechat-mp-specs/typings/message';

type IMessageItem = Wechat.Message.IMessageItem;
export enum EInsertModeType {
  EMOJI = 'emoji',
  NICKNAME = 'nickname',
  DATE = 'date',
  LINK = 'link',
  MINIPROGRAM = 'miniprogram',
  INTERACTIVE_LINK = 'interactiveLink',
  ACTIVE_LINE = 'activeLink',
  IOS_ACTIVE_LINK = 'iosActiveLink',
}

export type InsertMode = EInsertModeType[];

interface IStoreState {
  /** 是否可预览状态 */
  isPreview: boolean;
  /** 可选择的消息类型 */
  typeOptions: Array<{ label: string; value: IMessageItem['msgType'] }>;
  /** 快速选择小程序列表 */
  miniProgramList: IOfficialAccountCommonMiniProgramItem[];
}

interface IStoreDispatcher {
  onAddItem: () => void;
  onPutItem: <T extends IMessageItem>(itemIdx: number, item: T) => void;
  onDeleteItem: (itemIdx: number) => void;
  onChooseMpNews: (callback: IMpNewsManagerProps['onItemTap']) => void;
  onChooseImage: (callback: IImageManagerProps['onItemTap']) => void;
  onTypeChange: (itemIdx: number, value: IMessageItem['msgType']) => void;
  onMoveUpItem: (itemIdx: number) => void;
  onMoveDownItem: (itemIdx: number) => void;
}

export interface IMessageFormProps extends IStoreDispatcher, IStoreState {
  messageList: IMessageItem[];
  radioProps?: GroupProps;
  limitCount?: number;
  insertMode?: InsertMode;
  maxTextLength?: number;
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
  onChooseMpNews: () => {},
  onTypeChange: () => {},
  onAddItem: () => {},
  onMoveUpItem: () => {},
  onMoveDownItem: () => {},
});

export default ({
  children,
  isPreview = false,
  typeOptions,
  miniProgramList,
  onAddItem,
  onPutItem,
  onDeleteItem,
  onTypeChange,
  onChooseImage,
  onChooseMpNews,
  onMoveUpItem,
  onMoveDownItem,
}: PropsWithChildren<IMessageFormProps>) => {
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
      onChooseMpNews,
      onTypeChange,
      onAddItem,
      onMoveUpItem,
      onMoveDownItem,
    };
  }, [onPutItem, onDeleteItem, onChooseImage, onChooseMpNews, onTypeChange, onAddItem, onMoveUpItem, onMoveDownItem]);

  return (
    <messageFormStoreState.Provider value={storeState}>
      <messageFormStoreDispatcher.Provider value={storeDispatcher}>{children}</messageFormStoreDispatcher.Provider>
    </messageFormStoreState.Provider>
  );
};
