import { event } from '@ice/stark-data';
import { useMount, usePersistFn, useUnmount } from 'cool-hooks';

// 用户进入到没有权限页面的处理
// v1: 子应用去判断 => 告诉妇婴用 => 妇婴用处理 : 1. 子应用都要写
// v2: 让妇婴用去判断处理 方案：1. pathname判断  =>

// TODO handleNoAccessPage是否是同一个

export default () => {
  const handleNoAccessPage = usePersistFn(({ path, method }: { path?: string; method?: string }) => {
    const nextPath = path ?? '/data/overview';
    const nextMethod = method ?? 'replace';
    event.emit('appHistory', {
      path: nextPath,
      method: nextMethod,
    });
  });

  useMount(() => {
    event.on('noAccessPage', handleNoAccessPage);
  });

  useUnmount(() => {
    event.off('noAccessPage', handleNoAccessPage);
  });

  return {
    emitNoAccessPage,
  };
};

export function emitNoAccessPage({ path, method }: { path?: string; method?: string }) {
  event.emit('noAccessPage', {
    path,
    method,
  });
}
