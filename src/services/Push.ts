import { EPushPlanStatus } from '../models/PushPlanNew';

export enum EGetPushPlanListFiltersCode {
  STATUS = 1,
}
export type IGetPushPlanListFilters = { code: EGetPushPlanListFiltersCode.STATUS; data: EPushPlanStatus };
