import { useHistory } from 'ice';
import { useMount } from 'cool-hooks';
import React, { useMemo, useState } from 'react';
import { layout, Button, Message, Popconfirm, Icon, Dialog } from '@cool/cool-ui';

import services from '@/services';
import editorStore from '@/pages/PlanEditor/editorStore';
import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

// Comps
import Dashboard from './comps/Dashboard';
import { EditorContainer } from '../PlanEditor';
import TargetStatus from '@/components/TargetStatus';
import getPrevOrNextDateText from '@/subtree/shared/src/libs/getPrevOrNextDateText';
import PushScheduleType from '@/components/PushScheduleType';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';

function PageHeaderRight() {
  const history = useHistory();
  const storeState = editorStore.useState();
  const storeDispatcher = editorStore.useDispatcher();
  const canPause = useMemo(() => {
    let result = false;
    const { status, type, nextTime } = storeState.planInfo;

    if (status === 'pause') {
      result = true;
    } else if (type === 'regular' && nextTime > +new Date()) {
      result = true;
    } else if (type === 'loop') {
      result = true;
    }

    return result;
  }, [storeState.planInfo]);

  async function requestWrapper(callback: () => {}) {
    // STEP: 进行中
    storeDispatcher.setIsSavingPostState(true);

    try {
      // STEP: 提交信息
      await callback();
    } catch (err) {
      catchAndShowError(err);
    } finally {
      storeDispatcher.setIsSavingPostState(false);
    }
  }

  function handleDelete() {
    requestWrapper(async () => {
      // STEP: 提交信息
      try {
        await services.plan.delete(storeState.planInfo.id);

        // STEP: 完成
        Message.success({
          title: '删除成功',
          className: 'message-filled',
        });

        // STEP: 返回列表
        history.go(-1);
      } catch (err) {
        catchAndShowError(err);
      }
    });
  }

  function handlePause() {
    requestWrapper(async () => {
      // STEP: 提交信息
      try {
        await services.plan.pause(storeState.planInfo.id);

        // STEP: 完成
        Message.success({
          title: '已暂停',
          className: 'message-filled',
          duration: 1200,
        });

        setTimeout(() => {
          // storeDispatcher
          history.go(0);
        }, 1200);
      } catch (err) {
        catchAndShowError(err);
      }
    });
  }

  function handleRestart() {
    requestWrapper(async () => {
      // STEP: 提交信息
      try {
        await services.plan.restart(storeState.planInfo.id);

        // STEP: 完成
        Message.success({
          title: '已开启',
          className: 'message-filled',
        });

        // storeDispatcher
        history.go(0);
      } catch (err) {
        catchAndShowError(err);
      }
    });
  }

  return (
    <>
      {canPause && (
        <>
          {storeState.planInfo.status === 'pause' ? (
            <Button type="primary" onClick={handleRestart}>
              启 动
            </Button>
          ) : (
            <Button style={{ background: '#fff' }} onClick={handlePause}>
              暂 停
            </Button>
          )}
        </>
      )}

      <Popconfirm
        title="是否删除该推送计划？"
        okText="确定"
        cancelText="取消"
        align="bl"
        okButtonProps={{
          warning: true,
        }}
        cancelButtonProps={{
          type: 'secondary',
        }}
        onConfirm={() => {
          handleDelete();
        }}
      >
        <Button className="ml1n" warning>
          <Icon type="ashbin" />
        </Button>
      </Popconfirm>
    </>
  );
}

function Title() {
  const storeState = editorStore.useState();
  const { pushSchedule } = storeState.postState;
  return (
    <div className="flex flex-y-center">
      {`推送计划 / ${storeState.postState.name}`}
      {pushSchedule.type !== 'once' && pushSchedule.type !== 'immediately' && (
        <PushScheduleType scheduleType={pushSchedule.type} size="medium" className="ml2n -mr1n" />
      )}

      {storeState.planInfo.status === 'planning' ? (
        <TargetStatus
          type={storeState.planInfo.status}
          className="ml2n"
          text={`待推送 | ${getPrevOrNextDateText(storeState.planInfo.nextTime).text}`}
          bordered
        />
      ) : (
        <TargetStatus
          type={storeState.planInfo.status}
          className="ml2n"
          onClick={() => {
            if (storeState.planInfo.status === 'fail') {
              Dialog.alert({
                title: '错误信息',
                overlayProps: {
                  style: {
                    maxWidth: '600px',
                  },
                },
                closeMode: ['mask'],
                content: storeState.planInfo.pushDescription,
              });
            }
          }}
          bordered
        />
      )}
    </div>
  );
}

function Container() {
  const history = useHistory();
  const [navActiveIdx, setNavActiveIdx] = useState(0);

  useMount(() => {
    window.scrollTo({ top: 0 });
  });

  return (
    <div>
      <layout.PageHeader
        title={<Title />}
        navList={[
          {
            name: '总览',
          },
          {
            name: '推送内容',
          },
        ]}
        navActiveIdx={navActiveIdx}
        onNavItemTap={(itemIdx) => {
          setNavActiveIdx(itemIdx);
        }}
        onBackIconTap={() => {
          history.go(-1);
        }}
        right={<PageHeaderRight />}
        backIcon
      />
      <div
        style={{
          display: navActiveIdx === 0 ? 'block' : 'none',
        }}
      >
        <Dashboard />
      </div>
      <div
        style={{
          display: navActiveIdx === 1 ? 'block' : 'none',
        }}
      >
        <EditorContainer />
      </div>
    </div>
  );
}

export default function PlanDetail() {
  return (
    <officialAccountStore.Provider>
      <editorStore.Provider>
        <Container />
      </editorStore.Provider>
    </officialAccountStore.Provider>
  );
}
