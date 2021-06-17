import React from 'react';
import { BaseEmoji, CategoryName, Picker as EmojiPicker } from 'emoji-mart';
import 'emoji-mart/css/emoji-mart.css';
import './index.scss';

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
  'custom',
  'search',
  'recent',
];

const Wechat_Sheet_Columns = 11;
const Wechat_Sheet_Rows = 10;

function getCustomEmojiData() {
  const spriteUrl =
    'https://files.xiami.com/images/album/img76/07d8ec1a38a5462c3afbfac41413b8af/c6ae866976d87363286e17974e518763.png';

  const text = `[微笑][发呆][流泪][尴尬][抓狂][悠闲][鼓掌][恐惧][哇][胜利][福]
[色][得意][害羞][发怒][吐][疑问][坏笑][无语][社会社会][勾引][烟花]
[睡][大哭][闭嘴][调皮][愉快][咒骂][右哼哼][失望][翻白眼][抱拳][爆竹]
[呲牙][惊讶][囧][难过][白眼][嘘][鄙视][嘿哈][666][OK][猪头]
[偷笑][傲慢][困][惊恐][憨笑][晕][委屈][捂脸][打脸][拳头][跳跳]
[衰][骷髅][敲打][再见][擦汗][抠鼻][快哭了][奸笑][叹气][啤酒]
[亲亲][阴险][可怜][笑脸][生病][破涕为笑][脸红][机智][让我看看][蛋糕]
[皱眉][吃瓜][耶][天啊][汗][Emm][旺柴][好的][苦涩][玫瑰]
[裂开][嘴唇][爱心][加油][心碎][拥抱][强][弱][握手][咖啡]
[凋谢][菜刀][炸弹][月亮][合十][便便][太阳][礼物][红包][庆祝]`;
  const textArray = text.match(/\[(.+?)\]/g);

  if (!textArray) return [];

  const fullLines = 5; // 满数量的行数
  const fullLineMaxNum = 11; // 满数量行数的图片个数
  const unFullLineNum = 10; // 非满数量行数图片个数

  const result = textArray.map((name, idx) => {
    const currentNum = idx;
    let x = 0;
    let y = 0;

    // CONDI: 如果是非满数量行数的情况
    if (currentNum > fullLines * fullLineMaxNum) {
      const num = currentNum - fullLines; // 少了5个
      y = Math.floor(num / unFullLineNum); //  行数
      x = num % unFullLineNum; // 位数
    } else {
      const num = currentNum; //
      y = Math.floor(num / fullLineMaxNum); //  6 行数
      x = num % fullLineMaxNum; //  位数
    }

    return {
      id: ['small'],
      name,
      short_names: [name],
      spriteUrl,
      sheet_x: x,
      sheet_y: y,
      customCategory: '全部',
    };
  });

  // STEP: 转化成目标顺序
  const targetText = `[微笑][撇嘴][色][发呆][得意][流泪][害羞][闭嘴]
  [睡][大哭][尴尬][发怒][调皮][呲牙][惊讶][难过]
  [囧][抓狂][吐][偷笑][愉快][白眼][傲慢][困][惊恐]
  [憨笑][悠闲][咒骂][疑问][嘘][晕][衰][骷髅][敲打]
  [再见][擦汗][抠鼻][鼓掌][坏笑][右哼哼][鄙视][委屈]
  [快哭了][阴险][亲亲][可怜][笑脸][生病][脸红][破涕为笑]
  [恐惧][失望][无语][嘿哈][捂脸][奸笑][机智][皱眉][耶]
  [吃瓜][加油][汗][天啊][Emm][社会社会][旺柴][好的]
  [打脸][哇][翻白眼][666][让我看看][叹气][苦涩][裂开]
  [嘴唇][爱心][心碎][拥抱][强][弱][握手][胜利][抱拳]
  [勾引][拳头][OK][合十][啤酒][咖啡][蛋糕][玫瑰][凋谢]
  [菜刀][炸弹][便便][月亮][太阳][庆祝][礼物][红包][福]
  [烟花][爆竹][猪头][跳跳][发抖][转圈]`;

  const targetTextArray = targetText.match(/\[(.+?)\]/g);

  if (!targetTextArray) return [];

  const data = [];
  for (let i = 0; i < targetTextArray.length; i += 1) {
    const item = result.find((resultItem) => resultItem.name === targetTextArray[i]);

    if (item) {
      data.push(item);
    }
  }

  return data;
}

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
          custom={getCustomEmojiData()}
          sheetColumns={Wechat_Sheet_Columns}
          sheetRows={Wechat_Sheet_Rows}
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
