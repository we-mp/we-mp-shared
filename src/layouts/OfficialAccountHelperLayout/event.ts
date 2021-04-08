import { event } from '@ice/stark-data';

export default class OfficialHelperLayoutEvent {
  static reloadTab() {
    event.emit('officialAccountHelperLayout/reloadTab');
  }
}
