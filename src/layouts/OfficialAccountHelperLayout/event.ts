import { event } from '@ice/stark-data';

export default class OfficialHelperLayoutEvent {
  static RELOAD_TAB = 'officialAccountHelperLayout/reloadTab';

  static reloadTab() {
    event.emit(this.RELOAD_TAB);
  }
}
