import dayjs from 'dayjs';
import React, { useEffect, useMemo } from 'react';
import TableStyles from '@/subtree/shared/src/assets/css/table.module.scss';
import { Balloon, Dialog, Table } from '@cool/cool-ui';
import { IGetPushPlanRecordInfo, IPushPlanItem } from '@/models/Plan';
import { useMount, usePersistFn } from 'ahooks';
import services from '@/services';
import { useParams } from 'ice';
import { useImmerState } from 'cool-hooks';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import TargetStatus from '@/components/TargetStatus';
import getPrevOrNextDateText from '@/subtree/shared/src/libs/getPrevOrNextDateText';
import dayjsDuration from 'dayjs/plugin/duration';

import styles from './index.module.scss';
import getThousandText from '@/libs/getThousandText';

dayjs.extend(dayjsDuration);

const RecordStatus = (val: IPushPlanItem['status'], itemIdx: number, item: IGetPushPlanRecordInfo) => (
  <TargetStatus
    className="mr3n"
    type={val}
    style={{
      margin: '0 auto',
    }}
    onClick={() => {
      if (val === 'fail') {
        Dialog.alert({
          title: '错误信息',
          overlayProps: {
            style: {
              maxWidth: '600px',
            },
          },
          closeMode: ['mask'],
          content: item.errors,
        });
      }
    }}
  />
);

const RecordPushTime = (val: number, itemIdx: number, item: IGetPushPlanRecordInfo) => {
  const dateText = getPrevOrNextDateText(item.pushTime);

  return (
    <div
      style={{
        whiteSpace: 'nowrap',
        opacity: 0.9,
      }}
    >
      <>
        {dayjs(val).format('YYYY/MM/DD HH:mm')}
        {dateText.isPrev && (
          <p style={{ opacity: 0.5, margin: '2px 0 -2px', transform: 'scale(0.95)', transformOrigin: '0 50%' }}>
            {dateText.text}
          </p>
        )}
      </>
    </div>
  );
};

const RecordPeopleNum = (val: number, itemIdx: number, item: IGetPushPlanRecordInfo) => (
  <div
    className="c-st"
    style={{
      fontWeight: item.type === 'parent' ? 500 : 'normal',
    }}
  >
    {val ? getThousandText(val) : '-'}
  </div>
);

const RecordOfficialAccount = (val, itemIdx: number, item: IGetPushPlanRecordInfo) => {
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
          <div
            style={{
              backgroundImage: `url(${val.headImg})`,
              backgroundColor: '#f7f8f9',
              border: '2px solid #fff',
            }}
            className={'avatar4n -mr2n'}
          />
        </div>
      }
    >
      <div key={val.id}> • {val.nickname}</div>
    </Balloon.Tooltip>
  );
};

const RecordExecutedTime = (val: number, itemIdx: number, item: IGetPushPlanRecordInfo) => {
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

const RecordId = (val: number, itemIdx: number, item: IGetPushPlanRecordInfo) => (
  <div style={{ display: 'inline-block' }}>{val}</div>
);

function PlanRecord() {
  const params = useParams();

  const [listInfo, setListInfo] = useImmerState<IPage<IGetPushPlanRecordInfo>>({
    list: [],
    last: false,
    total: 0,
    page: -1,
    pageSize: 10,
  });

  const initData = usePersistFn(async () => {
    const nextPage = listInfo.page + 1;
    try {
      const { data: result } = await services.plan.getRecordList(nextPage, Number(params.id));
      setListInfo(() => result);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  useMount(() => {
    initData();
  });

  return (
    <>
      <div className="mt1n" />
      <div className={styles.Title}>推送记录</div>
      <div className={TableStyles.Table}>
        <Table primaryKey="id" dataSource={listInfo.list} loading={false}>
          <Table.Column title="记录ID" dataIndex="id" width={80} cell={RecordId} />
          <Table.Column title="公众号" dataIndex="officialInfo" width={150} cell={RecordOfficialAccount} />
          <Table.Column title="预估推送人数" dataIndex="accruedNum" cell={RecordPeopleNum} />
          <Table.Column title="实际推送人数" dataIndex="actualNum" cell={RecordPeopleNum} />
          <Table.Column title="推送时间" dataIndex="pushTime" cell={RecordPushTime} />
          <Table.Column title="推送耗时" dataIndex="useTime" cell={RecordExecutedTime} />
          <Table.Column title="推送状态" dataIndex="status" align="center" cell={RecordStatus} />
        </Table>
      </div>
    </>
  );
}

export default PlanRecord;
