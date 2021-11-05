import dayjs from 'dayjs';
import { history, Link } from 'ice';
import React, { useState } from 'react';
import { Pagination, Button, Table, Balloon, Divider, Icon } from '@cool/cool-ui';
import { useImmerState, useMount, usePersistFn, useUpdateEffect } from 'cool-hooks';
import useSearchQuery from '@/subtree/shared/src/hooks/useSearchQuery';

import services from '@/services';
import {
  IPushPlanList,
  IPushPlanItem,
  IPushPlanItemTypeWithAll,
  IPushPlanItemType,
} from '@/subtree/shared/src/models/PushPlan';

// Libs
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import getPrevOrNextDateText from '@/subtree/shared/src/libs/getPrevOrNextDateText';

// Comps
import TargetStatus from '@/subtree/shared/src/components/PushTargetStatus';
import PushScheduleType from '@/subtree/shared/src/components/PushScheduleType';

import TableStyles from '@/subtree/shared/src/assets/css/table.module.scss';
import { OfficialErrorsPopupApi } from '../../components/OfficialErrorsPopup';

const INITIAL_SORT_INFO: {
  sortName: string;
  sortType: 'asc' | 'desc' | undefined;
} = {
  sortName: '',
  sortType: undefined,
};

function goDetail(id: number) {
  history.push(`/plan/detail/${id}`);
}

function goCopy(id: number) {
  history.push(`/plan/create?copy_id=${id}`);
}

const PlanName = (val: string, itemIdx: number, item: IPushPlanItem) => {
  return (
    <Link
      className="c-t"
      style={{ minWidth: '180px', fontWeight: 500, cursor: 'pointer' }}
      to={`/plan/detail/${item.id}`}
    >
      <PushScheduleType
        style={{ marginRight: '2px', transform: 'scale(0.9)' }}
        visible={
          item.pushSchedule.type !== 'immediately' && item.pushSchedule.type !== 'once' && item.pushSchedule.type !== ''
        }
        scheduleType={item.pushSchedule.type}
      />
      <span style={{ color: '#3E71F7' }}>{val}</span>
    </Link>
  );
};

const PlanNum = (val: number, itemIdx: number, item: IPushPlanItem) => (
  <div
    className="c-st"
    style={{
      fontWeight: 500,
    }}
  >
    {String(val).replace(new RegExp('(\\d)(?=(\\d{3})+$)', 'ig'), '$1,')}
    <span style={{ fontWeight: 'normal', opacity: '.5' }}> / </span>
    {String(item.accruedNum).replace(new RegExp('(\\d)(?=(\\d{3})+$)', 'ig'), '$1,')}
  </div>
);

const PlanOfficialAccountList = (val: IPushPlanItem['officialAccountList']) => {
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
          {val.length > 5 && (
            <div
              style={{
                backgroundColor: '#f7f8f9',
                border: '2px solid #fff',
                fontSize: '12px',
                color: '#76757b',
                lineHeight: '30px',
                textAlign: 'center',
              }}
              className={'avatar4n -mr2n'}
            >
              +{val.length - 5}
            </div>
          )}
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

const PlanCreateTime = (val: number) => (
  <div
    style={{
      whiteSpace: 'nowrap',
      opacity: 0.9,
    }}
  >
    {dayjs(val).format('YYYY/MM/DD HH:mm')}
  </div>
);

const PlanPushTime = ({ val, item, type }: { val: number; item: IPushPlanItem; type: IPushPlanItemTypeWithAll }) => {
  const dateText = getPrevOrNextDateText(val);

  return (
    <div
      style={{
        whiteSpace: 'nowrap',
        opacity: 0.9,
      }}
    >
      {type === 'loop' ? (
        <>
          {val === 0 ? (
            '-'
          ) : (
            <>
              {dateText.isPrev ? dayjs(val).format('YYYY/MM/DD HH:mm') : '-'}
              {dateText.isPrev && (
                <p style={{ opacity: 0.5, margin: '2px 0 -2px', transform: 'scale(0.95)', transformOrigin: '0 50%' }}>
                  {dateText.text}
                </p>
              )}
            </>
          )}
        </>
      ) : (
        <>
          {dayjs(val).format('YYYY/MM/DD HH:mm')}

          {!dateText.isPrev && item.status !== 'pause' && (
            <p style={{ opacity: 0.5, margin: '2px 0 -2px', transform: 'scale(0.95)', transformOrigin: '0 50%' }}>
              下次：{dateText.text}
            </p>
          )}
        </>
      )}
    </div>
  );
};

const PlanNextTime = (val: number, itemIdx: number, item: IPushPlanItem) => {
  const dateText = getPrevOrNextDateText(val);
  return (
    <div
      style={{
        whiteSpace: 'nowrap',
        opacity: 0.9,
      }}
    >
      {dateText.isPrev || item.status === 'pause' ? '-' : dayjs(val).format('YYYY/MM/DD HH:mm')}

      {!dateText.isPrev && item.status !== 'pause' && (
        <p style={{ opacity: 0.5, margin: '2px 0 -2px', transform: 'scale(0.95)', transformOrigin: '0 50%' }}>
          {dateText.text}
        </p>
      )}
    </div>
  );
};

const PlanStatus = (val: IPushPlanItem['status'], itemIdx: number, item: IPushPlanItem) => {
  if (val === 'pushing') {
    const lastTime = 5 - (+dayjs() - item.pushTime) / 1000 / 60;
    // console.log(lastTime);
    return (
      <Balloon.Tooltip
        className="next-tooltip-black"
        align="t"
        trigger={
          <div>
            <TargetStatus
              className="mr3n"
              type={val}
              style={{
                margin: '0 auto',
                transform: 'scale(0.95)',
              }}
            />
          </div>
        }
      >
        预估{(lastTime > 1 ? lastTime : 1).toFixed(0)}分钟内推送完成
      </Balloon.Tooltip>
    );
  }

  return (
    <>
      <TargetStatus
        className="mr3n"
        type={val}
        style={{
          margin: '0 auto',
          transform: 'scale(0.95)',
        }}
        onClick={() => {
          if (val === 'fail') {
            OfficialErrorsPopupApi({ errors: item.errors });
          }
        }}
      />
    </>
  );
};

const PlanController = (val: undefined, itemIdx: number, item: IPushPlanItem) => (
  <>
    <Balloon.Tooltip
      className="next-tooltip-black"
      align="t"
      trigger={
        <Button
          size="small"
          text
          type="primary"
          onClick={() => {
            goDetail(item.id);
          }}
          style={{
            fontWeight: 'normal',
          }}
        >
          查看
        </Button>
      }
    >
      查看详情
    </Balloon.Tooltip>
    <Divider direction="ver" />
    <Balloon.Tooltip
      className="next-tooltip-black"
      align="t"
      trigger={
        <Button
          size="small"
          text
          type="primary"
          onClick={() => {
            goCopy(item.id);
          }}
          style={{
            fontWeight: 'normal',
          }}
        >
          复制
        </Button>
      }
    >
      复制计划并新建
    </Balloon.Tooltip>
  </>
);

export default function Plan() {
  const [query, setQuery] = useSearchQuery<{
    type: IPushPlanItemTypeWithAll;
    page: number;
  }>({
    type: 'all',
    page: 1,
  });

  const [listInfo, setListInfo] = useImmerState<IPushPlanList>({
    list: [],
    last: false,
    total: 0,
    page: 0,
    pageSize: 10,
  });
  const [isLoading, setIsLoading] = useState(false);

  const [sortInfo, setSortInfo] = useImmerState(INITIAL_SORT_INFO);

  function handleOnPaginationChange(page: number) {
    setQuery({
      page: String(page),
    });
  }

  const handleOnPaginationSort = usePersistFn((dataIndex: string, order: 'asc' | 'desc') => {
    setSortInfo((draft) => {
      const isNextClear = draft.sortType === 'asc' && order === 'desc';

      if (isNextClear) {
        Object.assign(draft, INITIAL_SORT_INFO);
        return;
      }

      draft.sortName = dataIndex;
      draft.sortType = order;
    });
  });

  const initData = usePersistFn(async () => {
    let nextPage = Number(query.page);

    // STEP: 程序是以0开始
    nextPage -= 1;
    if (nextPage <= 0) {
      nextPage = 0;
    }

    setIsLoading(true);
    try {
      const { data: res } = await services.plan.getList(nextPage, {
        ...sortInfo,
        type: query.type as IPushPlanItemTypeWithAll,
      });
      setListInfo(() => res);
    } catch (err) {
      catchAndShowError(err);
    } finally {
      setIsLoading(false);
    }
  });

  useUpdateEffect(() => {
    initData();
  }, [query.page]);

  useUpdateEffect(() => {
    // STEP: 重置筛选
    setSortInfo((draft) => {
      if (draft.sortType === undefined) {
        initData();
        return;
      }

      // eslint-disable-next-line no-param-reassign
      Object.assign(draft, INITIAL_SORT_INFO);

      // STEP: 因为sortName改变会触发initData，所以这里不再进行initData
    });
  }, [query.type]);

  useUpdateEffect(() => {
    initData();
  }, [sortInfo.sortName, sortInfo.sortType]);

  useMount(() => {
    initData();
  });

  return (
    <div className="m3n">
      <div className={TableStyles.Table}>
        <Table
          dataSource={listInfo.list}
          primaryKey="id"
          loading={isLoading}
          sort={{ [sortInfo.sortName]: sortInfo.sortType }}
          sortIcons={{
            desc: <Icon type="-right-triangle" size={12} />,
            asc: <Icon style={{ top: '4px' }} type="-right-triangle-copy" size={12} />,
          }}
          onSort={handleOnPaginationSort}
        >
          <Table.Column
            title="计划ID"
            dataIndex="id"
            width={80}
            cell={(val: IPushPlanItem['id']) => <div className="c-s">{val}</div>}
          />
          <Table.Column title="计划名称" dataIndex="name" width={240} cell={PlanName} />
          <Table.Column
            title={
              <>
                推送人数 <span style={{ fontWeight: 'normal', fontSize: '12px' }}> (实际/预估)</span>
              </>
            }
            align="center"
            dataIndex="actualNum"
            cell={PlanNum}
          />
          <Table.Column title="公众号" dataIndex="officialAccountList" width={150} cell={PlanOfficialAccountList} />
          <Table.Column title="创建时间" dataIndex="createTime" cell={PlanCreateTime} />
          {query.type === 'loop' ? (
            <Table.Column
              title="上次推送时间"
              dataIndex="lastTime"
              cell={(val: IPushPlanItem['lastTime'], itemIdx: number, item: IPushPlanItem) => (
                <PlanPushTime {...{ val, item, type: query.type as IPushPlanItemType }} />
              )}
            />
          ) : (
            <Table.Column
              title="推送时间"
              dataIndex="pushTime"
              cell={(val: IPushPlanItem['pushTime'], itemIdx: number, item: IPushPlanItem) => (
                <PlanPushTime {...{ val, item, type: query.type as IPushPlanItemTypeWithAll }} />
              )}
            />
          )}
          {query.type === 'loop' && (
            <Table.Column title="下次推送时间" dataIndex="nextTime" cell={PlanNextTime} sortable />
          )}
          <Table.Column title="推送状态" dataIndex="status" align="center" cell={PlanStatus} />
          <Table.Column title="操作" align="center" cell={PlanController} />
        </Table>
      </div>
      <div
        className="flex mt2n"
        style={{
          justifyContent: 'flex-end',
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
    </div>
  );
}
