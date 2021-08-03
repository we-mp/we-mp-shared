import tokenHelper from '@/libs/token';
import { Dialog } from '@cool/cool-ui';

function goAuth({ onOk, onCancel }: { onOk?: () => void; onCancel?: () => void }) {
  const baseURL = '/api/wx/auth';
  const targetURL = `${baseURL}?token=Bearer%20${tokenHelper.token}`;

  window.open(targetURL, '_blank');

  Dialog.confirm({
    title: '是否已授权？',
    content: '请在新页面中扫码授权公众号权限，以便我们为你提供服务',
    okProps: {
      children: '已授权',
    },
    onOk,
    onCancel,
  });
}

export default goAuth;
