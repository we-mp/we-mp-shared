import { event } from '@ice/stark-data';

export default class GlobalEvents {
  static CHILD_HISTORY = 'history';

  static invokeChildHistory({
    method = 'push',
    path,
    jumpOutside = false,
  }: {
    method?: 'push';
    path: string;
    jumpOutside?: boolean;
  }) {
    event.emit(this.CHILD_HISTORY, {
      method,
      path,
      jumpOutside,
    });
  }
}
