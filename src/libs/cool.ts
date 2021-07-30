import { event } from '@ice/stark-data';

class Cool {
  showLoginPopup() {
    event.emit('showLoginPopup');
  }

  reloadOfficialList() {
    event.emit('updateOfficialList');
  }
}

export default new Cool();
