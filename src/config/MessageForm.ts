import { EInsertModeType, InsertModeList } from '../components/MessageForm/store';

export default class MessageFormConfig {
  static inst = new MessageFormConfig();

  insertModeObj: Record<string, EInsertModeType[]> = {
    subscribe: InsertModeList,
    keywords: InsertModeList,
    defaultReply: InsertModeList,
    menu: InsertModeList,
    advancePush: InsertModeList,
  };

  getInsertMode(moduleKey: string, callback?: (payload: EInsertModeType[]) => EInsertModeType[]) {
    const result = this.insertModeObj[moduleKey] ?? [];
    return callback ? callback(result) : result;
  }
}
