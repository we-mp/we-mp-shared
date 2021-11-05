import { Wechat } from 'wechat-mp-specs/typings/message';

export default function setTemplateMessage(templateInfo: Wechat.Message.IMessageTemplateItem['data']) {
  const result = JSON.parse(JSON.stringify(templateInfo)) as Wechat.Message.IMessageTemplateItem['data'];
  Object.keys(result.data).forEach((key) => {
    if (!result.data[key].visible) {
      result.data[key].value = result.data[key].example;
    }
  });
  return result;
}
