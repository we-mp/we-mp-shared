import { GroupProps } from '@cool/cool-ui/lib/form';
import React, { createContext, PropsWithChildren, useMemo } from 'react';

import { IImageManagerProps } from '../ImageManager';
import { IOfficialAccountCommonMiniProgramItem } from '../../models/OfficialAccount';
import { IMpNewsManagerProps } from '../MpNewsManager';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { IActiveQrcodeTableItem } from '../../models/ActiveQrcode';
import { ICardCouponItem, IRelactiveItem } from '../../models/CouponList';

type IMessageItem = Wechat.Message.IMessageItem;
export enum EInsertModeType {
  /** 表情 */
  EMOJI = 'emoji',
  /** 昵称 */
  NICKNAME = 'nickname',
  /** 日期 */
  DATE = 'date',
  /** 链接 */
  LINK = 'link',
  /** 小程序 */
  MINIPROGRAM = 'miniprogram',
  /** 互动链 */
  INTERACTIVE_LINK = 'interactiveLink',
  /** 安卓互动链 */
  ACTIVE_LINE = 'activeLink',
  /** ios互动链 */
  IOS_ACTIVE_LINK = 'iosActiveLink',
  /** 自定义变量 */
  CUSTOM_VARIABLE = 'customVariable',
}

export const InsertModeList = [
  EInsertModeType.EMOJI,
  EInsertModeType.NICKNAME,
  EInsertModeType.DATE,
  EInsertModeType.LINK,
  EInsertModeType.MINIPROGRAM,
  EInsertModeType.INTERACTIVE_LINK,
  // EInsertModeType.ACTIVE_LINE,
  // EInsertModeType.IOS_ACTIVE_LINK,
  EInsertModeType.CUSTOM_VARIABLE,
];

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
  isImageMultiple?: boolean;
  activeQrcodePlanList?: IActiveQrcodeTableItem[];
  chooseFromMaterial?: boolean;
  couponList?: ICardCouponItem[] | IRelactiveItem[];
  couponType?: string;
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
