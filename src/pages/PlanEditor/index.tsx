import { Dialog, Loading, Message } from '@cool/cool-ui';
import { useHistory, useParams } from 'ice';
import React, { useCallback, useEffect } from 'react';
import { useDebounceEffect, usePersistFn, useSearchQuery } from 'cool-hooks';

import services from '@/services';
import { IPushPlanDetail } from '@/models/Plan';
import editorStore, { IStoreState } from './editorStore';
import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';
import useMode from '@/layouts/EditorLayout/hooks/useMode';

// Comps
import Form from './comps/Form';
import Preview from '../../layouts/EditorLayout/comps/Preview';
import EditorLayout from '@/layouts/EditorLayout';
import FixedFooter from '@/layouts/EditorLayout/comps/FixedFooter';
import TotalAccruedNum from '@/layouts/EditorLayout/comps/TotalAccruedNum';
import TargetOfficialAccount from '@/layouts/EditorLayout/comps/TargetOfficialAccount';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import planCheck from '@/libs/planCheck';

export function EditorContainer() {
  const history = useHistory();
  const params = useParams();
  const [query] = useSearchQuery({
    copy_id: -1,
  });
  const mode = useMode();
  const storeState = editorStore.useState();
  const storeDispatcher = editorStore.useDispatcher();
  const officialAccountState = officialAccountStore.useState();

  // STEP: 设置编辑状态
  useEffect(() => {
    storeDispatcher.setIsEditing(storeState.mode === 'edit' || storeState.mode === 'create');
  }, [storeDispatcher, storeState.mode]);

  // STEP: 设置是否可编辑
  useEffect(() => {
    storeDispatcher.setEditable(storeState.planInfo.status === 'pause');
  }, [storeDispatcher, storeState.planInfo.status]);

  // STEP: 更新预估人数
  useDebounceEffect(
    () => {
      if (storeState.mode === 'preview') return;
      storeDispatcher.reloadAccruedNumInfo({
        targetOfficialAccountIds: storeState.postState.targetOfficialAccountIds,
        targetType: storeState.postState.targetType,
        targetFilters: storeState.postState.targetFilters,
      });
    },
    [
      storeDispatcher,
      storeState.postState.targetOfficialAccountIds,
      storeState.postState.targetType,
      storeState.postState.targetFilters,
      storeState.mode,
    ],
    {
      wait: 200,
    },
  );

  // STEP: 更新当前选择公众号详细列表
  useEffect(() => {
    const result: IStoreState['targetOfficialAccountState'] = [];
    officialAccountState.list.forEach((item) => {
      if (storeState.postState.targetOfficialAccountIds.indexOf(item.id) > -1) {
        result.push(item);
      }
    });
    storeDispatcher.setTargetOfficialAccountState(result);
  }, [storeDispatcher, storeState.postState.targetOfficialAccountIds, officialAccountState.list]);

  const submitSave = usePersistFn(async () => {
    let planId = storeState.planInfo.id;
    const isModeCreate = storeState.mode === 'create';

    // STEP: 进行中
    storeDispatcher.setIsSavingPostState(true);

    try {
      // STEP: 提交信息
      if (isModeCreate) {
        const { data: res } = await services.plan.create(storeState.postState);
        planId = res.id;
      } else {
        await services.plan.put({ ...storeState.postState, id: storeState.planInfo.id });
      }

      // STEP: 完成
      Message.success({
        title: '创建成功',
        className: 'message-filled',
      });

      // STEP: 改为预览模式
      history.replace(`/plan/detail/${planId}?mode=preview`);
    } catch (err) {
      catchAndShowError(err);
    } finally {
      storeDispatcher.setIsSavingPostState(false);
    }
  });

  async function checkSaveImage() {
    storeDispatcher.setIsSavingPostState(true);
    try {
      const result = await services.media.checkOfficialImage(
        storeState.targetOfficialAccountState.map((item) => item.id),
        storeState.postState.messageList,
      );
      submitSave();
    } catch (err) {
      Dialog.confirm({
        title: err.response.data.message,
        content: '请确认是否重新尝试提交？',
        onOk: () => checkSaveImage(),
      });
    } finally {
      storeDispatcher.setIsSavingPostState(false);
    }
  }

  const handleSave = usePersistFn(async () => {
    const { postState } = storeState;
    const { pushSchedule } = postState;
    planCheck(postState, () => {
      if (pushSchedule.type === 'once' && pushSchedule.data <= new Date().getTime()) {
        Dialog.confirm({
          title: '确认是否立即推送?',
          content: '定时时间设置小于当前时间将会立即推送',
          onOk: () => submitSave(),
        });
      } else if (pushSchedule.type === 'immediately') {
        Dialog.confirm({
          title: '确认是否立即推送?',
          onOk: () => submitSave(),
        });
      } else {
        submitSave();
      }
    });
  });

  const initData = useCallback(
    async (options: { mode: string }) => {
      const id = Number(params.id);
      const copyId = Number(query.copy_id);
      const needLoadInfo = options.mode === 'preview' || options.mode === 'edit';
      const needCopyInfo = options.mode === 'create' && copyId !== -1;

      let infoRes: IPushPlanDetail | null = null;
      if (needLoadInfo) {
        try {
          infoRes = (await services.plan.getDetail(id)).data;
        } catch (err) {
          Message.warning({
            title: err.response.data.message,
            className: 'message-filled',
          });
          return;
        }
      }

      if (needCopyInfo) {
        try {
          infoRes = (await services.plan.getDetail(copyId)).data;
        } catch (err) {
          catchAndShowError(err);
          return;
        }
      }

      storeDispatcher.setState((draft) => {
        // STEP: 设置基础
        draft.type = 'plan';
        draft.mode = options.mode as 'preview';
        // CONDI: 预览和编辑模式 => 加载信息
        if ((needLoadInfo || needCopyInfo) && infoRes) {
          Object.assign(draft.planInfo, infoRes);
          Object.assign(draft.postState, infoRes);
          Object.assign(draft.targetOfficialAccountState, infoRes.officialAccountList);
        }
        draft.hasInit = true;
      });
    },
    [params.id, query.copy_id, storeDispatcher],
  );

  useEffect(() => {
    initData({ mode });
  }, [mode, initData]);

  return (
    <Loading
      style={{ display: 'block' }}
      visible={!storeState.hasInit || storeState.isSavingPostState}
      className="next-loading-fixed"
    >
      <EditorLayout
        top={
          <FixedFooter
            isEditing={storeState.isEditing}
            editable={storeState.editable}
            previewOfficialAccountId={
              storeState.targetOfficialAccountState.length ? storeState.targetOfficialAccountState[0].id : -1
            }
            postState={storeState.postState}
            onSave={handleSave}
          >
            <TargetOfficialAccount
              isEditing={storeState.isEditing}
              accruedNumInfo={storeState.accruedNumInfo}
              targetOfficialAccountState={storeState.targetOfficialAccountState}
              targetOfficialAccountIds={storeState.postState.targetOfficialAccountIds}
              setOfficialAccountIds={storeDispatcher.setOfficialAccountIds}
            />
            <TotalAccruedNum
              isEditing={storeState.isEditing}
              accruedNumInfo={storeState.accruedNumInfo}
              isLoading={storeState.accruedNumInfoLoading}
            />
          </FixedFooter>
        }
        preview={<Preview messageList={storeState.postState.messageList} />}
      >
        <Form />
      </EditorLayout>
    </Loading>
  );
}
