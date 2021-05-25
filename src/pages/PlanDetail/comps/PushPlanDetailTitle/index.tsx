import React from 'react';

import PushScheduleType from '@/subtree/shared/src/components/PushScheduleType';
import PushTargetStatus from '@/subtree/shared/src/components/PushTargetStatus';
import getPrevOrNextDateText from '@/subtree/shared/src/libs/getPrevOrNextDateText';
import { OfficialErrorsPopupApi } from '@/subtree/shared/src/components/OfficialErrorsPopup';
import { IPushSchedule } from '@/subtree/shared/src/models/PushSchedule';
import { IPushPlanDetail } from '@/subtree/shared/src/models/PushPlan';
import { EPushPlanStatus } from '@/subtree/shared/src/models/PushPlanNew';

export default ({
  pushSchedule,
  name,
  status,
  errors,
  nextTime,
}: {
  pushSchedule: IPushSchedule;
  name: string;
  nextTime: number;
  status: EPushPlanStatus;
  errors: IPushPlanDetail['errors'];
}) => {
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
              OfficialErrorsPopupApi({ errors });
            }
          }}
        />
      )}
    </div>
  );
};
