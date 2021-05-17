// 同步设置中，如果用到关键词计划，需要在保存时提交用到的id

import services from '@/services';
import { useComponentApi, usePersistFn } from 'cool-hooks';
import { Wechat } from 'wechat-mp-specs/typings/message';
import LinkMiniPop from '../components/LinkMiniPop';
import { IMiniProgramUseOriginal } from '../models/MiniProgram';

export default () => {
  const [LinkMiniPopApi, LinkMiniPopPlaceholder] = useComponentApi(LinkMiniPop, {
    list: [],
  });

  async function getCheckOfficialIds(officialId: number) {
    const res = await services.groupOfficial.getGroupOfficialIds(officialId);
    return Promise.resolve(res);
  }

  async function getUseMiniAppidList(officialId: number, original?: IMiniProgramUseOriginal, planIds?: number[]) {
    const res = await services.miniProgram.getUseList(officialId, original, planIds);
    const { appids: appidList } = res.data;
    return Promise.resolve(appidList);
  }

  async function checkMessageList(
    checkOfficialIds: number[],
    list: Wechat.Message.IMessageItem[],
    onOk?: () => void,
    onClose?: () => void,
  ) {
    let canContinues = true;

    // STEP: 先进行关联小程序逻辑
    const { data: result } = await services.miniProgram.checkMessage(checkOfficialIds, list);
    const { appids: appIds } = result;

    if (result.list.length) {
      LinkMiniPopApi.show({
        list: result.list,
        onOk,
        onClose,
      });
      canContinues = false;
    }

    return [canContinues, appIds] as const;
  }

  async function checkOfficialCopy(
    checkOfficialIds: number[],
    appidList: string[],
    onOk?: () => void,
    onClose?: () => void,
  ) {
    let canContinues = true;

    // STEP: 先进行关联小程序逻辑
    const { data: result } = await services.miniProgram.checkCopy(checkOfficialIds, appidList);
    const { appids: appIds } = result;

    if (result.list.length) {
      LinkMiniPopApi.show({
        list: result.list,
        onOk,
        onClose,
      });
      canContinues = false;
    }

    return [canContinues, appIds] as const;
  }

  return {
    getCheckOfficialIds,
    checkMessageList,
    LinkMiniPopPlaceholder,
    getUseMiniAppidList,
    checkOfficialCopy,
  };
};
