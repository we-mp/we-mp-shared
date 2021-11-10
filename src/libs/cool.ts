import { event } from '@ice/stark-data';
import { isInIcestark } from '@ice/stark-app';

class Cool {
  showLoginPopup() {
    event.emit('showLoginPopup');
  }

  reloadOfficialList() {
    event.emit('updateOfficialList');
  }

  getNavigateInfo() {
    const isChild = !isInIcestark();
    return isChild ? { height: 0 } : { height: 52 };
  }
}

export default new Cool();
