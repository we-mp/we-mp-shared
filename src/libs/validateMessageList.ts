import { Wechat } from 'wechat-mp-specs/typings/message';

const ValidatorRules = {
  text: {
    content: {
      required: true,
      message: '文本内容不能为空',
    },
  },
  voice: {
    voiceUrl: {
      required: true,
      message: '语音内容不能为空',
    },
  },
  video: {
    title: {
      required: true,
      message: '视频标题不能为空',
    },
    description: {
      required: true,
      message: '视频描述不能为空',
    },
    videoUrl: {
      required: true,
      message: '视频内容不能为空',
    },
  },
  activeqrcode: {
    name: {
      required: true,
      message: '请选择活码计划',
    },
  },
  wxcard: {
    id: {
      required: true,
      message: '请选择卡券',
    },
  },
  image: {
    images: {
      length: 1,
      message: '请至少选择一张图片',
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

      if (
        ValidatorRules[item.msgType][resKeys].length &&
        item.data[resKeys].length < ValidatorRules[item.msgType][resKeys].length
      ) {
        validatorResultList[i].pass = false;
        if (validatorResultList[i].message === '') {
          validatorResultList[i].message = ValidatorRules[item.msgType][resKeys].message;
        }
      }
    });
  }
  return validatorResultList;
}
