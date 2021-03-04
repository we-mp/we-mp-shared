import React, { FC, useMemo } from 'react';
import { Button, form } from '@cool/cool-ui';

import ImageForm from './comps/Image';
import MiniForm from './comps/Mini';
import TextForm from './comps/Text';

import formStyles from '../../assets/css/form.module.scss';
import { IOfficeAccountItem } from '../../models/OfficialAccount';

type IMessageItem = Wechat.Message.IMessageItem;
type RadioProps = ConstructorParameters<typeof Radio.Group>['0'];

const { Radio } = form;

const Options: Array<{ label: string; value: Wechat.Message.IMessageItem['msgType'] }> = [
  {
    label: '文本',
    value: 'text',
  },
  {
    label: '小程序',
    value: 'miniProgramPage',
  },
  {
    label: '图片',
    value: 'image',
  },
];

const Article: FC<{
  itemIdx: number;
  isEditing: boolean;
  item: Wechat.Message.IMessageItem;
  officialAccountList: IOfficeAccountItem[];
  radioProps?: RadioProps;
  handleDelete: (itemIdx: number) => void;
  putMessage: <T extends IMessageItem>(itemIdx: number, item: T) => void;
  handleTypeChange: (itemIdx: number, value: Wechat.Message.IMessageItem['msgType']) => void;
}> = ({
  item,
  itemIdx,
  isEditing,
  officialAccountList,
  radioProps = {},
  handleDelete,
  handleTypeChange,
  putMessage,
}) => {
  const Form = useMemo(() => {
    switch (item.msgType) {
      case 'text':
        return (
          <TextForm
            itemIdx={itemIdx}
            isEditing={isEditing}
            item={item as Wechat.Message.IMessageTextItem}
            putMessage={putMessage}
          />
        );

      case 'miniProgramPage':
        return (
          <MiniForm
            isEditing={isEditing}
            itemIdx={itemIdx}
            officialAccountList={officialAccountList}
            item={item as Wechat.Message.IMessageMiniItem}
            putMessage={putMessage}
          />
        );

      case 'image':
        return (
          <ImageForm
            itemIdx={itemIdx}
            isEditing={isEditing}
            officialAccountList={officialAccountList}
            item={item as Wechat.Message.IMessageImageItem}
            putMessage={putMessage}
          />
        );

      default:
        return null;
    }
  }, [isEditing, item, itemIdx, officialAccountList, putMessage]);

  return (
    <article className={formStyles.Article}>
      <Radio.Group
        shape="button"
        size="large"
        value={item.msgType}
        dataSource={Options}
        isPreview={!isEditing}
        className="next-radio-group-full mt0n mb2n"
        onChange={(newVal) => {
          handleTypeChange(itemIdx, String(newVal));
        }}
        {...radioProps}
      />

      {Form}
      {isEditing && (
        <footer className={formStyles.ArticleFooter}>
          <Button
            onClick={() => {
              handleDelete(itemIdx);
            }}
            type="normal"
            className="mt2n"
            warning
          >
            删除
          </Button>
        </footer>
      )}
    </article>
  );
};

interface MessageFormProps {
  isEditing?: boolean;
  officialAccountList: IOfficeAccountItem[];
  messageList: Wechat.Message.IMessageItem[];
  radioProps?: ConstructorParameters<typeof Radio.Group>['0'];
  addMessage: () => void;
  handleDelete: (itemIdx: number) => void;
  putMessage: <T extends IMessageItem>(itemIdx: number, item: T) => void;
  handleTypeChange: (itemIdx: number, value: Wechat.Message.IMessageItem['msgType']) => void;
}

export default ({
  isEditing = true,
  messageList = [],
  officialAccountList = [],
  radioProps,
  addMessage,
  putMessage,
  handleDelete,
  handleTypeChange,
}: MessageFormProps) => {
  return (
    <div className="mt2n">
      {messageList.map((item, itemIdx) => (
        <Article
          item={item}
          // eslint-disable-next-line react/no-array-index-key
          key={itemIdx}
          itemIdx={itemIdx}
          isEditing={isEditing}
          handleDelete={handleDelete}
          putMessage={putMessage}
          handleTypeChange={handleTypeChange}
          officialAccountList={officialAccountList}
          radioProps={radioProps}
        />
      ))}

      {isEditing && (
        <button className={formStyles.AddArticleBtn} onClick={addMessage}>
          + 新增推送内容
        </button>
      )}
    </div>
  );
};
