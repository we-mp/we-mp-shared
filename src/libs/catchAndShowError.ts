import { Message } from '@cool/cool-ui';

export default function catchAndShowError(err: any) {
  Message.warning({
    title: err.isAxiosError ? err.response.data : err.message,
    className: 'message-filled',
    duration: 1200,
  });
}
