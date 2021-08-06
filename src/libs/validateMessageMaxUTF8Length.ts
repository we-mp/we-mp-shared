import { Wechat } from 'wechat-mp-specs/typings/message';
import getStringLengthByUTF8 from './getStringLengthByUTF8';

export default function validateMessageMaxUTF8length(messageList: Wechat.Message.IMessageItem[]) {
  let canGo = true;
  for (let i = 0, len = messageList.length; i < len; i += 1) {
    if (messageList[i].msgType !== 'text') continue;
    const utf8Length = getStringLengthByUTF8((messageList[i] as Wechat.Message.IMessageTextItem).data.content);
    if (utf8Length > 2000) {
      canGo = false;
      break;
    }
  }
  return canGo;
}
