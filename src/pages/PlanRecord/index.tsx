/* eslint-disable @typescript-eslint/indent */
import dayjs from 'dayjs';
import React, { useEffect, useMemo, useState } from 'react';
import TableStyles from '@/subtree/shared/src/assets/css/table.module.scss';
import { Balloon, Pagination, Table } from '@cool/cool-ui';
import { IGetPushPlanRecordInfo, IPushPlanItem } from '@/subtree/shared/src/models/PushPlan';
import { useMount, usePersistFn } from 'ahooks';
import services from '@/services';
import { useParams } from 'ice';
import { useImmerState } from 'cool-hooks';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import TargetStatus from '@/subtree/shared/src/components/PushTargetStatus';
import getPrevOrNextDateText from '@/subtree/shared/src/libs/getPrevOrNextDateText';
import dayjsDuration from 'dayjs/plugin/duration';

import styles from './index.module.scss';
import { OfficialErrorsPopupApi } from '../../components/OfficialErrorsPopup';
import getThousandText from '../../libs/getThousandText';

dayjs.extend(dayjsDuration);

const RecordStatus = (val: IPushPlanItem['status'], itemIdx: number, item: IPushPlanItem) => (
  <TargetStatus
    className="mr3n"
    type={val}
    style={{
      margin: '0 auto',
    }}
    onClick={() => {
      if (val === 'fail') {
        OfficialErrorsPopupApi({ errors: item.errors });
      }
    }}
  />
);

const RecordPushTime = (val: number, itemIdx: number, item: { type: 'children' | 'parent'; pushTime: number }) => {
  if (item.type === 'children') return '-';

  const dateText = getPrevOrNextDateText(item.pushTime);

  return (
    <div
      style={{
        whiteSpace: 'nowrap',
        opacity: 0.9,
      }}
    >
      <>
        {item.pushTime !== 0 ? dayjs(val).format('YYYY/MM/DD HH:mm') : '-'}
        {dateText.isPrev && item.pushTime !== 0 && (
          <p style={{ opacity: 0.5, margin: '2px 0 -2px', transform: 'scale(0.95)', transformOrigin: '0 50%' }}>
            {dateText.text}
          </p>
        )}
      </>
    </div>
  );
};

const RecordPeopleNum = (val: number, itemIdx: number, item: { type: 'children' | 'parent' }) => (
  <div
    className="c-st"
    style={{
      fontWeight: item.type === 'parent' ? 500 : 'normal',
    }}
  >
    {val ? getThousandText(val) : '-'}
  </div>
);

const RecordOfficialAccount = (
  val: IPushPlanItem['officialAccountList'],
  itemIdx: number,
  currentItem: { type: 'children' | 'parent' },
) => {
  if (currentItem.type === 'children') {
    return (
      <div
        style={{
          display: 'flex',
        }}
      >
        {val.slice(0, 1).map((item) => {
          return (
            <div
              className="flex"
              style={{
                alignItems: 'center',
                marginLeft: '4px',
              }}
              key={item.id}
            >
              <div
                style={{
                  backgroundImage: `url(${item.headImg})`,
                  backgroundColor: '#f7f8f9',
                }}
                className={'avatar3n mr1n'}
              />
              <span
                style={{
                  opacity: 0.8,
                  fontSize: '12px',
                }}
              >
                {item.nickname}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <Balloon.Tooltip
      className="next-tooltip-black"
      align="r"
      trigger={
        <div
          style={{
            display: 'flex',
          }}
        >
          {val.slice(0, 5).map((item) => {
            return (
              <div
                key={item.id}
                style={{
                  backgroundImage: `url(${item.headImg})`,
                  backgroundColor: '#f7f8f9',
                  border: '2px solid #fff',
                }}
                className={'avatar4n -mr2n'}
              />
            );
          })}
        </div>
      }
    >
      <>
        {val.map((item) => {
          return <div key={item.id}> • {item.nickname}</div>;
        })}
      </>
    </Balloon.Tooltip>
  );
};

const RecordExecutedTime = (val: number) => {
  const duration = dayjs.duration(val < 1000 ? 1000 : val);

  return val ? (
    <div
      className="c-st"
      style={{
        opacity: 0.9,
      }}
    >
      {duration.minutes()}分{duration.seconds()}秒
    </div>
  ) : (
    '-'
  );
};

const RecordId = (val: string, itemIdx: number, item: { type: 'children' | 'parent' }) => (
  <div style={{ display: 'inline-block' }}>{item.type === 'parent' ? val : ''}</div>
);

function PlanRecord() {
  const params = useParams<{
    id: string;
  }>();
  const [page, setPage] = useState(-1);

  const [listInfo, setListInfo] = useImmerState<IPage<IGetPushPlanRecordInfo>>({
    list: [],
    last: false,
    total: 0,
    page: -1,
    pageSize: 10,
  });

  const [openRowKey, setOpenRowKey] = useImmerState(-1);

  // TODO: 缺失类型 且 不适合用Memo做
  const dataSource = useMemo<IPushPlanItem[]>(() => {
    const list: IPushPlanItem[] = listInfo.list.map((item) => {
      const children: IPushPlanItem[] = item.officialList.map((officialItem, officialIndex) => ({
        id: Number(`${item.id}${officialIndex}`),
        officialAccountList: [
          {
            id: officialItem.id,
            nickname: officialItem.officialName,
            headImg: officialItem.headImageUrl,
          },
        ],
        accruedNum: 0,
        actualNum: officialItem.actualNum,
        pushTime: item.pushTime,
        executedTime: officialItem.executeTime,
        status: officialItem.status,
        type: 'children',
        errors: item.officialList.length
          ? [
              {
                id: item.officialList[0].id,
                headImg: item.officialList[0].headImageUrl,
                nickname: item.officialList[0].officialName,
                fail: item.errors,
              },
            ]
          : [],

        // name: '',
        // createTime: 0,
        // lastTime: 0,
        // nextTime: 0,
        // targetType: 'all',
        // pushSchedule: '',
        // totalAccruedNum: 0,
        // totalActualNum: 0,
        // totalFailNum: 0,
        // totalPushNum: 0,
        // pushDescription: '',
      }));

      return {
        id: item.id,
        officialAccountList: item.officialList.map((oaItem, oaIdx) => ({
          id: oaIdx,
          nickname: oaItem.officialName,
          headImg: oaItem.headImageUrl,
        })),
        accruedNum: item.accruedNum,
        actualNum: item.actualNum,
        pushTime: item.pushTime,
        executedTime: item.executeTime,
        status: item.status,
        children,
        type: 'parent',
        errors: item.officialList.length
          ? [
              {
                id: item.officialList[0].id,
                headImg: item.officialList[0].headImageUrl,
                nickname: item.officialList[0].officialName,
                fail: item.errors,
              },
            ]
          : [],
      };
    });
    return list;
  }, [listInfo.list]);

  const initData = usePersistFn(async () => {
    let nextPage = page;
    nextPage -= 1;
    if (nextPage <= 0) {
      nextPage = 0;
    }
    try {
      const { data: result } = await services.plan.getRecordList(Number(params.id), nextPage);
      setListInfo(() => result);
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
    if (dataSource.length <= 0) return;
    setOpenRowKey(() => dataSource[0].id);
  }, [dataSource, setOpenRowKey]);

  useEffect(() => {
    initData();
  }, [initData, page]);

  useMount(() => {
    setPage(0);
  });

  return (
    <>
      <div className="mt1n" />
      <div className={styles.Title}>推送记录</div>
      <div className={TableStyles.Table}>
        <Table
          primaryKey="id"
          dataSource={dataSource}
          isTree
          loading={false}
          openRowKeys={[openRowKey]}
          onRowOpen={handleRowOpen}
        >
          <Table.Column title="记录ID" dataIndex="id" width={80} cell={RecordId} />
          <Table.Column title="公众号" dataIndex="officialAccountList" width={150} cell={RecordOfficialAccount} />
          <Table.Column title="预估推送人数" dataIndex="accruedNum" cell={RecordPeopleNum} />
          <Table.Column title="实际推送人数" dataIndex="actualNum" cell={RecordPeopleNum} />
          <Table.Column title="推送时间" dataIndex="pushTime" cell={RecordPushTime} />
          <Table.Column title="推送耗时" dataIndex="executedTime" cell={RecordExecutedTime} />
          <Table.Column title="推送状态" dataIndex="status" align="center" cell={RecordStatus} />
        </Table>
      </div>
      <div
        className="flex mt2n"
        style={{
          justifyContent: 'flex-end',
          paddingBottom: 32,
        }}
      >
        <Pagination
          type="pretty"
          current={listInfo.page + 1}
          total={listInfo.total}
          pageSize={listInfo.pageSize}
          onChange={handleOnPaginationChange}
        />
      </div>
    </>
  );
}

export default PlanRecord;
