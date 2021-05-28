import dayjs from 'dayjs';
import { Table } from '@cool/cool-ui';
import dayjsDuration from 'dayjs/plugin/duration';
import React, { useEffect } from 'react';

// Hooks
import usePushPlanRecord from '@/subtree/shared/src/pages/PlanRecord/hooks/usePushPlanRecord';
import usePushPlanRecordOpenRow from '@/subtree/shared/src/pages/PlanRecord/hooks/usePushPlanRecordOpenRow';

import services from '@/services';

// Libs
import getThousandText from '@/subtree/shared/src/libs/getThousandText';
import { IPushPlanRecordItem } from '@/subtree/shared/src/models/PushPlanNew';

// Comps
import TableTime from '@/subtree/shared/src/components/Table/Time';
import TableText from '@/subtree/shared/src/components/Table/Text';
import TableSection from '@/subtree/shared/src/components/TableSection';
import TargetStatus from '@/subtree/shared/src/components/PushTargetStatus';
import TableOfficialList from '@/subtree/shared/src/components/Table/OfficialList';
import { OfficialErrorsPopupApi } from '@/subtree/shared/src/components/OfficialErrorsPopup';

dayjs.extend(dayjsDuration);

function PlanRecord() {
  const { listInfo, handleOnPaginationChange } = usePushPlanRecord({ handlers: services.plan });
  const [openRowKey, setOpenRowKey, handleRowOpen] = usePushPlanRecordOpenRow();

  useEffect(() => {
    if (listInfo.list.length <= 0) return;
    setOpenRowKey(() => listInfo.list[0].id);
  }, [listInfo.list, setOpenRowKey]);

  return (
    <TableSection
      title="推送记录"
      paginationProps={{
        type: 'normal',
        pageSize: listInfo.pageSize,
        current: listInfo.page + 1,
        total: listInfo.total,
        onChange: handleOnPaginationChange,
      }}
      tableProps={{
        dataSource: listInfo.list,
        isTree: true,
        openRowKeys: [openRowKey],
        onRowOpen: handleRowOpen,
      }}
    >
      <Table.Column
        title="ID"
        dataIndex="id"
        width={80}
        cell={(val: IPushPlanRecordItem['id'], itemIdx: number, item: IPushPlanRecordItem) => (
          <TableText opacity={item.children ? 0.8 : 0}>{val}</TableText>
        )}
      />

      <Table.Column
        title="公众号"
        dataIndex="officialInfoList"
        cell={(val: IPushPlanRecordItem['officialInfoList'] = [], itemIdx: number, item: IPushPlanRecordItem) => (
          <>
            {item.children ? (
              <TableOfficialList val={val} />
            ) : (
              <div className="flex flex-y-center">
                <i style={{ backgroundImage: `url(${val[0]?.headImg})` }} className={'avatar3n'} />
                <span style={{ opacity: 0.8, margin: '0 0 0 4px' }}>{val[0]?.nickname}</span>
              </div>
            )}
          </>
        )}
      />

      <Table.Column
        title="预估推送人数"
        dataIndex="accruedNum"
        cell={(val: IPushPlanRecordItem['accruedNum'], itemIdx: number, item: IPushPlanRecordItem) => (
          <TableText fontWeight={item.children ? 500 : undefined} opacity={0.9}>
            {getThousandText(val)}
          </TableText>
        )}
      />

      <Table.Column
        title="实际推送人数"
        dataIndex="actualNum"
        cell={(val: IPushPlanRecordItem['actualNum'], itemIdx: number, item: IPushPlanRecordItem) => (
          <TableText fontWeight={item.children ? 500 : undefined} opacity={0.9}>
            {getThousandText(val)}
          </TableText>
        )}
      />

      <Table.Column
        title="推送时间"
        dataIndex="pushTime"
        cell={(val: IPushPlanRecordItem['pushTime'], itemIdx: number, item: IPushPlanRecordItem) => (
          <>{item.children ? <TableTime val={val} /> : '-'}</>
        )}
      />

      <Table.Column
        title="推送耗时"
        dataIndex="useTime"
        cell={(val: IPushPlanRecordItem['useTime']) => {
          const duration = dayjs.duration(val < 1000 ? 1000 : val);

          return (
            <TableText opacity={0.9}>
              {duration.minutes()}分{duration.seconds()}秒
            </TableText>
          );
        }}
      />

      <Table.Column
        title="推送状态"
        dataIndex="status"
        cell={(val: IPushPlanRecordItem['status'], itemIdx: number, item: IPushPlanRecordItem) => (
          <TargetStatus
            type={val}
            onClick={() => {
              if (val === 'fail') {
                OfficialErrorsPopupApi({ errors: item.errors });
              }
            }}
          />
        )}
      />
    </TableSection>
  );
}

export default PlanRecord;
