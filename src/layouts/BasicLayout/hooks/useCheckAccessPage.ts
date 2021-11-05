import { emitNoAccessPage } from '@/hooks/useNoAccessPage';
import { usePersistFn } from 'cool-hooks';
import { useState } from 'react';
import { INavItem } from '../navConfig';

function findNavItem(pathname: string, navList: INavItem[]): INavItem {
  let resultItem: INavItem = {
    name: '',
    path: '',
    desc: '',
    key: '',
  };
  for (let i = 0, len = navList.length; i < len; i += 1) {
    const item = navList[i];
    // 没有结束条件，更匹配的结果覆盖前面的结果
    if (pathname.indexOf(item.path) === 0) {
      resultItem = item;
    }

    if (item.child) {
      const childResult = findNavItem(pathname, item.child);
      if (childResult.key) {
        resultItem = childResult;
      }
    }
  }

  return resultItem;
}

export default () => {
  const [checkPass, setCheckPass] = useState(false);

  const checkAccessPage = usePersistFn((pathname: string, navList: INavItem[]) => {
    // STEP: 忽略特定路由判断
    if (pathname.indexOf('qrcode/channel/share') >= 0) {
      setCheckPass(true);
      return;
    }

    if (navList.length <= 0) return;
    // STEP: 查找pathname对应的nav
    const navItem = findNavItem(pathname, navList);
    // STEP: 找不到,没有访问权限 => 就跳转navList第一个的默认路由
    if (!navItem.key) {
      emitNoAccessPage({
        method: 'replace',
        path: navList[0].path,
      });
    }
    setCheckPass(true);
  });

  return {
    checkPass,
    checkAccessPage,
  };
};
