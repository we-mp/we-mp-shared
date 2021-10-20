import { Wechat } from 'wechat-mp-specs/typings/message';

const ValidatorRules = {
  text: {
    content: {
      required: true,
      message: '文本内容不能为空',
    },
  },
  image: {
    imageUrl: {
      required: true,
      message: '请选择图片',
    },
  },
  miniProgramPage: {
    title: {
      required: true,
      message: '小程序卡片标题不能为空',
    },
    appid: {
      required: true,
      message: '小程序appId不能为空',
    },
    pagePath: {
      required: true,
      message: '小程序路径不能为空',
    },
    thumbUrl: {
      required: true,
      message: '小程序图片不能为空',
    },
  },
};

export default function validateMessageList(
  list: Wechat.Message.IMessageItem[],
  { minLen = 1 }: { minLen?: number } = {},
) {
  if (list.length < minLen) {
    return [
      {
        pass: false,
        message: `请至少设置${minLen}条回复消息`,
      },
    ];
  }

  const validatorResultList: Array<{ pass: boolean; message: string }> = [];
  for (let i = 0, len = list.length; i < len; i += 1) {
    const item = list[i];
    validatorResultList[i] = {
      pass: true,
      message: '',
    };

    // TODO: 兼容news.data的情况
    if (!ValidatorRules[item.msgType]) {
      return validatorResultList;
    }

    Object.keys(ValidatorRules[item.msgType]).forEach((resKeys) => {
      if (ValidatorRules[item.msgType][resKeys].required && !item.data[resKeys]) {
        validatorResultList[i].pass = false;
        if (validatorResultList[i].message === '') {
          validatorResultList[i].message = ValidatorRules[item.msgType][resKeys].message;
        }
      }
    });
  }
  return validatorResultList;
}
