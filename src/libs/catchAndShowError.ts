import { Message } from '@cool/cool-ui';
import { event } from '@ice/stark-data';

const DEFAULT_MESSAGE = '服务升级中，请稍后尝试';
const STATUS_CODE_TO_MESSAGE = {
  500: `${DEFAULT_MESSAGE}(500)`,
  502: `${DEFAULT_MESSAGE}(502)`,
  504: `${DEFAULT_MESSAGE}(504)`,
};

export default function catchAndShowError(err: any) {
  window.Raven?.captureException(err);

  let message = '';

  if (err.isAxiosError && err.response) {
    const { data, code } = err.response;
    message = data?.message ?? data;

    if (data.code === 10401) {
      message = '需要登录';
      // STEP: 401 => 告诉主应用
      event.emit('unauthorized');
      // return;
    }

    if (!message) {
      message = STATUS_CODE_TO_MESSAGE[err.code] ? STATUS_CODE_TO_MESSAGE[err.code] : `${DEFAULT_MESSAGE}(${code})`;
    }
  } else {
    message = err.message;
  }

  // STEP: 其他错误 => 显示
  Message.warning({
    title: message,
    className: 'message-filled',
    duration: 1200,
  });

  return {
    message,
  };
}
