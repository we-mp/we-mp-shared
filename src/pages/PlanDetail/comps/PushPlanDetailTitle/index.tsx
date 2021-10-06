import React from 'react';

import PushScheduleType from '@/subtree/shared/src/components/PushScheduleType';
import PushTargetStatus from '@/subtree/shared/src/components/PushTargetStatus';
import getPrevOrNextDateText from '@/subtree/shared/src/libs/getPrevOrNextDateText';
import { OfficialErrorsPopupApi } from '@/subtree/shared/src/components/OfficialErrorsPopup';
import { IPushSchedule } from '@/subtree/shared/src/models/PushSchedule';
import { IPushPlanDetail } from '@/subtree/shared/src/models/PushPlan';
import { EPushPlanStatus } from '@/subtree/shared/src/models/PushPlanNew';
import { usePersistFn } from 'cool-hooks';
import services from '@/services';

export default ({
  id,
  pushSchedule,
  name,
  status,
  errors,
  nextTime,
}: {
  id: number;
  pushSchedule: IPushSchedule;
  name: string;
  nextTime: number;
  status: EPushPlanStatus;
  errors: IPushPlanDetail['errors'];
}) => {
  const handleShowError = usePersistFn(async () => {
    let currentErrors = errors;

    // CANDO: 这个逻辑并不完整，理论上可能length为0，应该判断是推送计划类型
    if (!currentErrors.length) {
      if (services.massPush) {
        const res = await services.massPush.getTaskErrors(id);
        currentErrors = res.data.errors;
      }
    }

    OfficialErrorsPopupApi({ errors: currentErrors });
  });

  return (
    <div className="flex flex-y-center">
      {`推送计划 / ${name}`}

      {pushSchedule.type !== 'once' && pushSchedule.type !== 'immediately' && (
        <PushScheduleType scheduleType={pushSchedule.type} size="medium" className="ml2n -mr1n" />
      )}

      {status === 'planning' ? (
        <PushTargetStatus
          type={status}
          className="ml2n"
          text={`待推送 | ${getPrevOrNextDateText(nextTime).text}`}
          bordered
        />
      ) : (
        <PushTargetStatus
          type={status}
          className="ml2n"
          bordered
          onClick={() => {
            if (status === 'fail') {
              handleShowError();
            }
          }}
        />
      )}
    </div>
  );
};
