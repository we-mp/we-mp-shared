import { Button, form, Icon } from '@cool/cool-ui';
import React, { FC, useContext, useEffect, useMemo, useState } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import type { RadioProps } from '@alifd/next/types/radio';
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
  radioProps?: RadioProps;
  insertMode?: InsertMode;
  maxTextLength?: number;
  isImageMultiple?: boolean;
  activeQrcodePlanList?: IActiveQrcodeTableItem[];
  couponList?: ICardCouponItem[];
  couponType?: string;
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
      onPutItem,
    };

    switch (item.msgType) {
      case 'text':
        return <TextForm {...baseProps} item={item} />;

      case 'activeqrcode':
        return <ActiveQrcode {...baseProps} item={item} planList={activeQrcodePlanList} />;

      case 'miniProgramPage':
        return (
          <MiniForm
            {...baseProps}
            item={item}
            onChooseImage={() => {
              onChooseImage((e, type) => {
                onPutItem<IMessageItem>(itemIdx, {
                  ...item,
                  data: {
                    ...item.data,
                    thumbMediaId: e.id,
                    thumbUrl: e.url,
                    type,
                  },
                });
              });
            }}
          />
        );

      case 'image':
        return (
          <ImageForm
            {...baseProps}
            item={item}
            isMultiple={isImageMultiple}
            onChooseImage={(isMultiple) => {
              onChooseImage((e, type) => {
                const imageItem = {
                  imageUrl: e.url,
                  mediaId: e.id,
                  type,
                };
                onPutItem<IMessageItem>(itemIdx, {
                  msgType: item.msgType,
                  data: {
                    ...item.data,
                    images: isMultiple ? item.data.images.concat(imageItem) : [imageItem],
                  },
                });
              });
            }}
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
                  voiceUrl: link,
                },
              });
            }}
          />
        );

      case 'video':
        return (
          <Video
            {...baseProps}
            item={item}
            onChooseVideo={(link) => {
              onPutItem<IMessageItem>(itemIdx, {
                msgType: item.msgType,
                data: {
                  ...item.data,
                  videoUrl: link,
                },
              });
            }}
            onChooseImage={() => {
              onChooseImage((e, type) => {
                onPutItem<IMessageItem>(itemIdx, {
                  msgType: item.msgType,
                  data: {
                    ...item.data,
                    thumbMediaUrl: e.url,
                  },
                });
              });
            }}
          />
        );

      case 'news': {
        return (
          <News
            {...baseProps}
            item={item}
            isPreview={isPreview}
            onChooseImage={() => {
              onChooseImage((e) => {
                onPutItem<Wechat.Message.IMessageNewsItem>(itemIdx, {
                  ...item,
                  msgType: item.msgType,
                  data: {
                    ...item.data,
                    articles: [
                      {
                        ...item.data.articles[0],
                        picUrl: e.url,
                      },
                    ],
                  },
                });
              });
            }}
          />
        );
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
  const [tabs, setTabs] = useState(typeOptions);
  useEffect(() => {
    const { userInfo, permissionInfo } = userState;
    if (!userInfo.id) return;
    let permissionKeyList = [...permissionInfo.openTrueKeyList, ...userInfo.experienceFunctions];
    if (!permissionKeyList.includes('messagePush/cardCouponPush')) {
      setTabs((state) => state.filter((v) => v.value !== 'wxcard'));
    }
  }, [userState]);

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
