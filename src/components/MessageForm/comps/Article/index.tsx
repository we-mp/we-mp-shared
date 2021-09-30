import { Button, form, Icon } from '@cool/cool-ui';
import React, { FC, useContext, useMemo } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import type { RadioProps } from '@alifd/next/types/radio';

import { messageFormStoreState, messageFormStoreDispatcher, InsertMode, EInsertModeType } from '../../store';

// Comps
import News from '../News';
import MpNews from '../MpNews';
import MiniForm from '../Mini';
import TextForm from '../Text';
import ImageForm from '../Image';

import formStyles from '../../../../assets/css/form.module.scss';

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
}> = ({
  item,
  itemIdx,
  radioProps = {},
  insertMode = [
    EInsertModeType.EMOJI,
    EInsertModeType.NICKNAME,
    EInsertModeType.DATE,
    EInsertModeType.LINK,
    EInsertModeType.MINIPROGRAM,
    EInsertModeType.INTERACTIVE_LINK,
    EInsertModeType.ACTIVE_LINE,
    EInsertModeType.IOS_ACTIVE_LINK,
  ],
  maxTextLength = undefined,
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
            onChooseImage={() => {
              onChooseImage((e, type) => {
                onPutItem<IMessageItem>(itemIdx, {
                  msgType: item.msgType,
                  data: {
                    ...item.data,
                    imageUrl: e.url,
                    mediaId: e.id,
                    type,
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

      default:
        return null;
    }
  }, [insertMode, isPreview, item, itemIdx, maxTextLength, onChooseImage, onChooseMpNews, onPutItem]);

  return (
    <article className={formStyles.Article}>
      <Radio.Group
        shape="button"
        size="large"
        value={item.msgType}
        dataSource={typeOptions}
        // @ts-ignore Fusion类型错误
        isPreview={isPreview}
        className="next-radio-group-full mt0n mb2n"
        onChange={(newVal: typeof item.msgType) => {
          onTypeChange(itemIdx, newVal);
        }}
        {...radioProps}
      />

      {Form}

      <footer className={formStyles.ArticleFooter} style={{ display: isPreview ? 'none' : 'flex' }}>
        <Button.Group className="mt2n" size="medium">
          <Button type="secondary" onClick={() => onMoveUpItem(itemIdx)}>
            上移
          </Button>
          <Button type="secondary" onClick={() => onMoveDownItem(itemIdx)}>
            下移
          </Button>
          <Button
            onClick={() => {
              onDeleteItem(itemIdx);
            }}
            type="secondary"
          >
            <Icon type="ashbin" />
          </Button>
        </Button.Group>
      </footer>
    </article>
  );
};

export default Article;
