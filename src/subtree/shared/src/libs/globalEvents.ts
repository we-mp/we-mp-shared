import { event } from '@ice/stark-data';

export default class GlobalEvents {
  static CHILD_HISTORY = 'history';

  static invokeChildHistory({ method = 'push', path }: { method?: 'push'; path: string }) {
    event.emit(this.CHILD_HISTORY, {
      method,
      path,
    });
  }
}
