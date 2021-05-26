import dayjs from 'dayjs';
import { useParams } from 'ice';
import { Table } from '@cool/cool-ui';
import dayjsDuration from 'dayjs/plugin/duration';
import React, { useEffect, useState } from 'react';
import { useMount, usePersistFn, useImmerState, useUpdateEffect } from 'cool-hooks';

import services from '@/services';

// Libs
import getThousandText from '../../libs/getThousandText';
import { IPushPlanRecordItem } from '@/subtree/shared/src/models/PushPlanNew';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';

// Comps
import TableTime from '../../components/Table/Time';
import TableSection from '../../components/TableSection';
import TableText from '@/subtree/shared/src/components/Table/Text';
import TableOfficialList from '../../components/Table/OfficialList';
import TargetStatus from '@/subtree/shared/src/components/PushTargetStatus';
import { OfficialErrorsPopupApi } from '../../components/OfficialErrorsPopup';

dayjs.extend(dayjsDuration);

function PlanRecord() {
  const params =
    useParams<{
      id: string;
    }>();
  const [page, setPage] = useState(-1);

  const [listInfo, setListInfo] = useState<IPage<IPushPlanRecordItem>>({
    list: [],
    last: false,
    total: 0,
    page: -1,
    pageSize: 10,
  });

  const [openRowKey, setOpenRowKey] = useImmerState(-1);

  const initData = usePersistFn(async () => {
    const nextPage = Math.max(page - 1, 0);

    try {
      const result = await services.plan.getRecordList(Number(params.id), nextPage);
      setListInfo(() => result.data);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  const handleOnPaginationChange = usePersistFn((currentPage: number) => {
    setPage(currentPage);
  });

  const handleRowOpen = usePersistFn(
    (openRowKeys: Array<number | string>, currentRowKey: String, expanded: Boolean) => {
      if (expanded) {
        setOpenRowKey(() => currentRowKey);
        return;
      }

      setOpenRowKey(() => -1);
    },
  );

  useEffect(() => {
    if (listInfo.list.length <= 0) return;
    setOpenRowKey(() => listInfo.list[0].id);
  }, [listInfo.list, setOpenRowKey]);

  useUpdateEffect(() => {
    initData();
  }, [initData, page]);

  useMount(() => {
    setPage(0);
  });

  return (
    <>
      <div className="mt1n" />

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
    </>
  );
}

export default PlanRecord;
