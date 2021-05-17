import React, { useState } from 'react';
import { Balloon, BalloonProps, Icon } from '@cool/cool-ui';
import { BaseEmoji, Picker as EmojiPicker } from 'emoji-mart';

import './index.scss';
import 'emoji-mart/css/emoji-mart.css';
import styles from './index.module.scss';

const I18n = {
  search: '查找',
  notfound: '找不到你要的emoji',
  categories: {
    search: '查找结果',
    recent: '最近使用',
    smileys: '笑脸和表情',
    people: '人类和身体',
    nature: '动物与自然',
    foods: '食物和饮料',
    activity: '活动',
    places: '旅行和地点',
    objects: '物品',
    symbols: '符号',
    flags: '旗帜',
    custom: '自定义',
  },
};

export default ({
  trigger,
  align,
  onSelect,
}: {
  trigger?: any;
  align?: BalloonProps['align'];
  onSelect?: (native: string) => void;
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <Balloon
      trigger={trigger ?? <Icon type="smile" className={styles.Emoji} size={15} />}
      triggerType="click"
      closable={false}
      needAdjust
      align={align ?? 'bl'}
      visible={visible}
      popupClassName={styles.EmojiPop}
      onVisibleChange={(v) => {
        setVisible(v);
      }}
    >
      <EmojiPicker
        native
        i18n={I18n}
        style={{ border: 'none' }}
        showPreview
        showSkinTones={false}
        useButton
        onSelect={(e: BaseEmoji) => {
          onSelect?.(e.native);
          setVisible(false);
        }}
      />
    </Balloon>
  );
};
