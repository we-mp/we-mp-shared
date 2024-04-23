import { Button, form, Icon } from '@cool/cool-ui';
import React, { FC, useContext, useEffect, useMemo, useState } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import type { GroupProps } from '@alifd/next/types/radio';
import style from './index.module.scss';
import { messageFormStoreState, messageFormStoreDispatcher, InsertMode, InsertModeList } from '../../store';

// Comps
import News from '../News';
import MpNews from '../MpNews';
import MiniForm from '../Mini';
import TextForm from '../Text';
import ImageForm from '../Image';
import CardCouponFrom from '../CardCoupon';

import formStyles from '../../../../assets/css/form.module.scss';
import ActiveQrcode from '../ActiveQrcode';
import { IActiveQrcodeTableItem } from '@/subtree/shared/src/models/ActiveQrcode';
import Video from '../Video';
import Voice from '../Voice';
import { ICardCouponItem } from '@/subtree/shared/src/models/CouponList';
import UserStore from '@/subtree/shared/src/store/User';

type IMessageItem = Wechat.Message.IMessageItem & {
  tip?: string;
};
const { Radio } = form;

const Article: FC<{
  itemIdx: number;
  item: IMessageItem;
  radioProps?: GroupProps;
  insertMode?: InsertMode;
  maxTextLength?: number;
  isImageMultiple?: boolean;
  activeQrcodePlanList?: IActiveQrcodeTableItem[];
  couponList?: ICardCouponItem[];
  couponType?: string;
  chooseFromMaterial?: boolean;
}> = ({
  item,
  itemIdx,
  radioProps = {},
  insertMode = InsertModeList,
  maxTextLength = undefined,
  isImageMultiple = false,
  activeQrcodePlanList = [],
  couponList = [],
  couponType = '',
  chooseFromMaterial,
}) => {
  const { isPreview, typeOptions } = useContext(messageFormStoreState);
  const { onPutItem, onDeleteItem, onChooseImage, onChooseMpNews, onTypeChange, onMoveUpItem, onMoveDownItem } =
    useContext(messageFormStoreDispatcher);

  const Form = useMemo(() => {
    const baseProps = {
      itemIdx,
      isPreview,
      insertMode,
      maxTextLength,
      chooseFromMaterial,
      onPutItem,
    };

    switch (item.msgType) {
      case 'text':
        return <TextForm {...baseProps} item={item} />;

      case 'activeqrcode':
        return <ActiveQrcode {...baseProps} item={item} planList={activeQrcodePlanList} />;

      case 'miniProgramPage':
        return <MiniForm {...baseProps} item={item} />;

      case 'image':
        return (
          <ImageForm
            {...baseProps}
            item={item}
            isMultiple={isImageMultiple}
            onDeleteImage={(imageItemIdx) => {
              const tempImages = JSON.parse(
                JSON.stringify(item.data.images),
              ) as Wechat.Message.IMessageImageItem['data']['images'];
              tempImages.splice(imageItemIdx, 1);

              onPutItem<IMessageItem>(itemIdx, {
                msgType: item.msgType,
                data: {
                  ...item.data,
                  images: tempImages,
                },
              });
            }}
          />
        );

      case 'voice':
        return (
          <Voice
            {...baseProps}
            item={item}
            onChooseVoice={(link) => {
              onPutItem<IMessageItem>(itemIdx, {
                msgType: item.msgType,
                data: {
                  ...item.data,
                  mediaId: 0,
                  type: 'localhost',
                  voiceUrl: link,
                },
              });
            }}
          />
        );

      case 'video':
        return <Video {...baseProps} item={item} />;

      case 'news': {
        return <News {...baseProps} item={item} isPreview={isPreview} />;
      }

      case 'mpNews':
        return (
          <MpNews
            {...baseProps}
            item={item}
            onChooseMpNews={() => {
              onChooseMpNews((e: Wechat.Message.IMessageMpNewsItem) => {
                if (e.data.articles[0].picUrl === '') {
                  onPutItem(itemIdx, {
                    ...item,
                    msgType: 'text',
                    data: {
                      ...item.data,
                      content: e.data.articles[0].title,
                    },
                  });
                } else {
                  onPutItem(itemIdx, {
                    ...item,
                    msgType: 'mpNews',
                    data: {
                      ...item.data,
                      ...e.data,
                    },
                  });
                }
              });
            }}
          />
        );
      case 'wxcard':
        return <CardCouponFrom {...baseProps} couponList={couponList} couponType={couponType} item={item} />;
      default:
        return null;
    }
  }, [
    insertMode,
    isPreview,
    item,
    itemIdx,
    maxTextLength,
    activeQrcodePlanList,
    onChooseImage,
    onChooseMpNews,
    onPutItem,
  ]);

  const userState = UserStore.useState();
  const tabs = useMemo(() => {
    let permissionKeyList = [...userState.permissionInfo.openTrueKeyList, ...userState.userInfo.experienceFunctions];

    if (!permissionKeyList.includes('card')) {
      return typeOptions.filter((v) => v.value !== 'wxcard');
    } else {
      return typeOptions;
    }
  }, [userState.permissionInfo.openTrueKeyList, typeOptions, userState.userInfo.experienceFunctions]);

  return (
    <UserStore.Provider>
      <article className={formStyles.Article}>
        <Radio.Group
          shape="button"
          value={item.msgType}
          dataSource={tabs}
          // @ts-ignore Fusion类型错误
          isPreview={isPreview}
          style={{ whiteSpace: 'nowrap' }}
          className={`next-radio-group-full mt0n mb2n ${style.RadioGroup}`}
          onChange={(newVal: typeof item.msgType) => {
            onTypeChange(itemIdx, newVal);
          }}
          {...radioProps}
        />

        {Form}

        <footer className={formStyles.ArticleFooter} style={{ display: isPreview ? 'none' : 'flex' }}>
          <Button.Group className="mt2n" size="small">
            <Button onClick={() => onMoveUpItem(itemIdx)}>上移</Button>
            <Button onClick={() => onMoveDownItem(itemIdx)}>下移</Button>
            <Button
              onClick={() => {
                onDeleteItem(itemIdx);
              }}
            >
              <Icon type="ashbin" />
            </Button>
          </Button.Group>
        </footer>
      </article>
    </UserStore.Provider>
  );
};

export default Article;
