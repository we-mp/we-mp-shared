import React from 'react';
import { BaseEmoji, CategoryName, Picker as EmojiPicker } from 'emoji-mart';
import 'emoji-mart/css/emoji-mart.css';
import './index.scss';
import WechatEmoji from 'wechat-emoji-plus';

export enum EMOJI_TYPE {
  NATIVE,
  WECHAT,
}

const Native_Categories = {
  search: '查找表情（暂不支持中文搜索）',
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

const Wechat_Categories = {
  search: '查找表情（支持中文搜索,如 微笑）',
  notfound: '找不到你要的微信标签',
  categories: {
    search: '查找结果',
    recent: '最近使用',
    custom: '全部',
  },
};

const Wechat_Categories_Exclude: CategoryName[] = [
  'people',
  'nature',
  'foods',
  'activity',
  'places',
  'objects',
  'symbols',
  'flags',
  'search',
  'recent',
];

export default ({ type = EMOJI_TYPE.WECHAT, onSelect }: { type?: EMOJI_TYPE; onSelect?: (native: string) => void }) => {
  return (
    <>
      {type === EMOJI_TYPE.NATIVE && (
        <EmojiPicker
          native
          i18n={Native_Categories}
          style={{ border: 'none' }}
          showPreview
          showSkinTones={false}
          useButton
          perLine={8}
          emojiSize={24}
          onSelect={(e: BaseEmoji) => {
            onSelect?.(e.native);
          }}
        />
      )}
      {type === EMOJI_TYPE.WECHAT && (
        <EmojiPicker
          custom={WechatEmoji.data}
          sheetColumns={WechatEmoji.spriteColumns}
          sheetRows={WechatEmoji.spriteRows}
          i18n={Wechat_Categories}
          style={{ border: 'none' }}
          showPreview
          showSkinTones={false}
          useButton
          perLine={8}
          emojiSize={24}
          exclude={Wechat_Categories_Exclude}
          onSelect={(e: BaseEmoji) => {
            onSelect?.(e.name);
          }}
        />
      )}
    </>
  );
};
