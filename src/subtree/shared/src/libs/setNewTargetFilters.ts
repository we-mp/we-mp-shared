import {
  EConditionType,
  EFilterCodeToType,
  EFilterType,
  IGetNewTargetFilterItem,
  ITargetFilterItem,
} from '../models/TargetFilters';

function setOldTargetFilters(targetFilters: IGetNewTargetFilterItem[]) {
  const result: ITargetFilterItem[] = [];
  for (let i = 0, iLen = targetFilters.length; i < iLen; i += 1) {
    const item = targetFilters[i];

    const type: EFilterType | undefined = EFilterCodeToType[item.code];

    if (!type) continue;

    let condition = EConditionType.EQ;
    const resultData: number[] | string[] = [];

    for (let j = 0, jLen = item.operates.length; j < jLen; j += 1) {
      const { msg, op, time } = item.operates[j];
      condition = op as EConditionType;
      if (msg) {
        (resultData as string[]).push(msg);
      }
      if (time) {
        (resultData as number[]).push(time);
      }
    }

    switch (type) {
      case EFilterType.SEX:
        result.push({
          type,
          condition,
          data: resultData as number[],
        });
        break;

      case EFilterType.REGION:
        result.push({
          type,
          condition,
          data: resultData as string[],
        });
        break;

      case EFilterType.SUBSCRIBE_SCENE:
        result.push({
          type,
          condition,
          data: resultData as string[],
        });
        break;

      case EFilterType.TOTAL_ACTIVE_TIME:
        result.push({
          type,
          condition,
          data: resultData as number[],
        });
        break;

      case EFilterType.SUBSCRIBE_TIME:
        result.push({
          type,
          condition,
          data: resultData as number[],
        });
        break;

      case EFilterType.LAST_ACTIVE_TIME:
        result.push({
          type,
          condition,
          data: resultData as number[],
        });
        break;

      case EFilterType.LAST_30_ACTIVE_DAY:
        result.push({
          type,
          condition,
          data: resultData as number[],
        });
        break;

      case EFilterType.USER_IS_ACTIVE:
        result.push({
          type,
          condition,
          data: resultData as string[],
        });
        break;

      case EFilterType.LAST_ACTIVE_TIME_FROM_TODAY:
        result.push({
          type,
          condition,
          data: resultData as number[],
        });
        break;

      default:
        break;
    }
  }
  return result;
}

export default setOldTargetFilters;
