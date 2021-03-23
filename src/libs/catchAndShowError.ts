import { Message } from '@cool/cool-ui';
import { event } from '@ice/stark-data';

export default function catchAndShowError(err: any) {
  let message = '';

  if (err.isAxiosError && err.response) {
    const { data } = err.response;
    message = data?.message ?? data;

    if (data.code === 10401) {
      message = '需要登录';
      // STEP: 401 => 告诉主应用
      event.emit('unauthorized');
      // return;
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
}
