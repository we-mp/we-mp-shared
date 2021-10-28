import { APP_MODE } from 'ice';
import { IApplicationItemInfo } from '../models/Application';

export default (info: IApplicationItemInfo) => {
  const searchParams = new URLSearchParams(info as unknown as Record<string, string>);

  switch (APP_MODE) {
    case 'production':
      window.open(`https://mp.cpshelp.cn/application/list/permission?${searchParams.toString()}`, '_self');
      break;

    case 'development':
      window.open(`https://dev.cpshelp.cn/application/list/permission?${searchParams.toString()}`, '_self');
      break;

    case 'local':
      window.open(`http://localhost:3333/application/list/permission?${searchParams.toString()}`, '_self');
      break;

    default:
      window.open(`https://mp.cpshelp.cn/application/list/permission?${searchParams.toString()}`, '_self');
      break;
  }
};
