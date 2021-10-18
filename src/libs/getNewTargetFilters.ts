import { ITargetFilterItem, EFilterType, EFilterTypeCode, IGetNewTargetFilterItem } from '../models/TargetFilters';

function getNewTargetFilters(targetFilters: ITargetFilterItem[]) {
  const result: IGetNewTargetFilterItem[] = [];
  for (let i = 0, iLen = targetFilters.length; i < iLen; i += 1) {
    const item = targetFilters[i];
    const operates: IGetNewTargetFilterItem['operates'] = [];
    for (let j = 0, jLen = item.data.length; j < jLen; j += 1) {
      let msg = '';
      let time = 0;
      switch (item.type) {
        case EFilterType.SEX:
          msg = String(item.data[j]);
          break;

        case EFilterType.REGION:
          msg = String(item.data[j]);
          break;

        case EFilterType.SUBSCRIBE_SCENE:
          msg = String(item.data[j]);
          break;

        case EFilterType.TOTAL_ACTIVE_TIME:
          msg = String(item.data[j]);
          break;

        case EFilterType.SUBSCRIBE_TIME:
          time = item.data[j];
          break;

        case EFilterType.LAST_ACTIVE_TIME:
          time = item.data[j];
          break;

        case EFilterType.LAST_30_ACTIVE_DAY:
          msg = String(item.data[j]);
          break;

        case EFilterType.USER_IS_ACTIVE:
          msg = String(item.data[j]);
          break;

        case EFilterType.LAST_ACTIVE_TIME_FROM_TODAY:
          msg = String(item.data[j]);
          break;

        default:
          break;
      }
      operates.push({
        msg,
        op: item.condition,
        time,
      });
    }

    const code = EFilterTypeCode[item.type];
    if (code) {
      result.push({
        code,
        operates,
      });
    }
  }

  return result;
}

export default getNewTargetFilters;
