import { Wechat } from 'wechat-mp-specs/typings/message';
import { event } from '@ice/stark-data';
import { ITemplateItem } from '@/subtree/shared/src/models/Template';

const baseColor = '#000000';

const findKey = (str) => {
  let [key] = str.split('.');
  key = key.replace(/{|}/gi, '');
  return key;
};

/**
 * 去除头尾的换行符\n
 * @param content
 */
function trimLineBreak(content: string) {
  return content.replace(/^\n*|\n*$/g, '');
}

/**
 * 去除头尾的回车符 \r
 * @param content
 */
function trimEnter(content: string) {
  return content.replace(/^\r*|\r*$/g, '');
}

function createKey(content: string) {
  const result: Wechat.Message.IMessageTemplateItem['data']['data'] = {};
  // STEP: 根据换行符等拆分
  const contentSplit = content.split(/[\r\n]+/gi);

  contentSplit.forEach((item) => {
    const itemSpilt = item.split(/:|：/);
    // STEP: {{productType.DATA}}：{{name.DATA}} 与 购买数量：{{number.DATA}}型
    if (itemSpilt.length > 1) {
      const [label, keyStr] = itemSpilt;
      const key = findKey(keyStr);

      //  STEP: {{productType.DATA}}：{{name.DATA}}
      if (item.indexOf('{{') === 0) {
        result[key] = {
          color: baseColor,
          label,
          value: '',
          example: '',
          visible: true,
        };
        // STEP: 动态label再追加一个item
        let [newItemLabel] = label.split('.');
        newItemLabel = newItemLabel.replace(/{|}/gi, '');
        result[newItemLabel] = {
          color: baseColor,
          label: '',
          value: '',
          example: '',
          visible: false,
        };
      } else {
        // 购买数量：{{number.DATA}}
        result[key] = {
          color: baseColor,
          label,
          value: '',
          example: '',
          visible: true,
        };
      }

      return;
    }

    if (item.indexOf('{{') === 0) {
      // {{remark.DATA}}
      const key = findKey(item);
      let label = '';
      switch (key) {
        case 'first':
          label = '首行';
          break;
        case 'remark':
          label = '备注';
          break;
        case 'content':
          label = '文本';
          break;
        case 'result':
          label = '结果';
          break;

        default:
          break;
      }
      result[key] = {
        color: baseColor,
        label,
        value: '',
        example: '',
        visible: true,
      };
    }
  });

  return result;
}

function setExampleValue(
  baseResult: Wechat.Message.IMessageTemplateItem['data']['data'],
  content: string,
  example: string,
) {
  const result = JSON.parse(JSON.stringify(baseResult)) as Wechat.Message.IMessageTemplateItem['data']['data'];
  const exampleSplit = example.split(/[\r\n]+/gi);
  const contentSplit = content.split(/[\r\n]+/gi);

  exampleSplit.forEach((item, itemIdx) => {
    // 示例内容包含\r\n 跳过
    if (itemIdx >= contentSplit.length) return;

    const contrastItem = contentSplit[itemIdx];

    if (item === contrastItem) {
      // '您好，您已购买成功。' === "您好，您已购买成功。",
      // 忽略
    } else {
      const itemSplit = contrastItem.split(/:|：/);

      if (itemSplit.length > 1) {
        // itemSplit

        if (itemSplit[0].indexOf('{{') === 0) {
          // "{{productType.DATA}}：{{name.DATA}}", => [{{productType.DATA}}, {{name.DATA}}]
          itemSplit.forEach((newItem, newItemIdx) => {
            const key = findKey(newItem); // => productType
            // item '商品名：微信数据容灾服务' => ["商品名", "微信数据容灾服务"]

            // 当item包含多个冒号的时候，下单时间:2014-8-20 11:45:20
            let newItemSplit = item.split(/:|：/);
            if (newItemSplit.length > 2) {
              const [firstItemSplit, ...secondItemSplit] = newItemSplit;
              newItemSplit = [firstItemSplit, secondItemSplit.join(':')];
            }

            const value = newItemSplit[newItemIdx];
            result[key].example = value;
            if (newItemIdx === 1) {
              result[key].label = result[findKey(itemSplit[0])].example;
            }
          });
        } else {
          // item '有效期：2014-09-12',
          const key = findKey(itemSplit[1]);
          // 当item包含多个冒号的时候，下单时间:2014-8-20 11:45:20
          let newItemSplit = item.split(/:|：/);
          if (newItemSplit.length > 2) {
            const [firstItemSplit, ...secondItemSplit] = newItemSplit;
            newItemSplit = [firstItemSplit, secondItemSplit.join(':')];
          }

          result[key].example = newItemSplit[1];
        }
      } else {
        // "{{remark.DATA}}"
        const key = findKey(contrastItem);
        result[key].example = item;
      }
    }
  });
  return result;
}

export function getTemplateMessage(template: ITemplateItem): Wechat.Message.IMessageTemplateItem {
  const { templateID, title, content, example, templateHash } = template;

  // STEP: 去除首尾多余的换行符回车符
  const trimContent = trimEnter(trimLineBreak(content));
  const trimExample = trimEnter(trimLineBreak(example));

  const baseResult = createKey(trimLineBreak(trimContent));

  let resultData = {};
  try {
    resultData = setExampleValue(baseResult, trimContent, trimExample);
  } catch (err) {
    event.emit('appReport', err);
    resultData = Object.keys(baseResult).map((key) => {
      return {
        ...baseResult[key],
      };
    });
  }

  return {
    msgType: 'template',
    data: {
      // TODO: 兼容延时回复修正templateID问题
      templateId: templateID ?? template.templateId,
      title,
      content,
      example,
      page: '',
      miniprogram: {
        appid: '',
        pagePath: '',
      },
      color: '#000',
      data: resultData,
      templateHash,
    },
  };
}
