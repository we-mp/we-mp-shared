import { useHistory } from 'ice';
import React, { useMemo } from 'react';
import { Button, Message, Popconfirm, Icon } from '@cool/cool-ui';

import services from '@/services';

// Libs
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import { IPushPlanItemType } from '@/subtree/shared/src/models/PushPlan';
import { EPushPlanStatus } from '@/subtree/shared/src/models/PushPlanNew';
import useDevice from '@/subtree/shared/src/hooks/useDevice';

// Comps

export default ({
  id,
  status,
  type,
  nextTime,
  setIsSavingPostState,
}: {
  id: number;
  status: EPushPlanStatus;
  type: IPushPlanItemType;
  nextTime: number;
  setIsSavingPostState: (payload: boolean) => void;
}) => {
  const history = useHistory();
  const { device } = useDevice();
  const canPause = useMemo(() => {
    let result = false;

    if (status === 'pause') {
      result = true;
    } else if (type === 'regular' && nextTime > +new Date()) {
      result = true;
    } else if (type === 'loop') {
      result = true;
    }

    return result;
  }, [status, type, nextTime]);

  async function requestWrapper(callback: () => {}) {
    // STEP: 进行中
    setIsSavingPostState(true);

    try {
      // STEP: 提交信息
      await callback();
    } catch (err) {
      catchAndShowError(err);
    } finally {
      setIsSavingPostState(false);
    }
  }

  function handleDelete() {
    requestWrapper(async () => {
      // STEP: 提交信息
      try {
        await services.plan.delete(id);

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
        await services.plan.pause(id);

        // STEP: 完成
        Message.success({
          title: '已暂停',
          className: 'message-filled',
          duration: 1200,
        });

        setTimeout(() => {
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
        await services.plan.restart(id);

        // STEP: 完成
        Message.success({
          title: '已开启',
          className: 'message-filled',
        });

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
          {status === 'pause' ? (
            <Button size={device === 'phone' ? 'small' : 'medium'} type="primary" onClick={handleRestart}>
              启 动
            </Button>
          ) : (
            <Button size={device === 'phone' ? 'small' : 'medium'} style={{ background: '#fff' }} onClick={handlePause}>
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
        <Button size={device === 'phone' ? 'small' : 'medium'} className="ml1n" warning>
          <Icon type="ashbin" />
        </Button>
      </Popconfirm>
    </>
  );
};
