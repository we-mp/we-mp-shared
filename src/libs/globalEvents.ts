import { event } from '@ice/stark-data';

export default class GlobalEvents {
  static CHILD_HISTORY = 'history';
  static CHILD_CHANGE_OFFICIAL = 'changeOfficial';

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

  static invokeChildChangeOfficial({ officialId }: { officialId: number }) {
    event.emit(this.CHILD_CHANGE_OFFICIAL, {
      officialId,
    });
  }
}
