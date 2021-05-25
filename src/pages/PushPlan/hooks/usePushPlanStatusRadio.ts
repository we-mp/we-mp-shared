import { usePersistFn } from 'cool-hooks';
import { useState, useMemo } from 'react';

import { EGetPushPlanListFiltersCode } from '@/subtree/shared/src/services/Push';
import PushPlanModel, { IPushPlanStatusRadio, EPushPlanStatus } from '@/subtree/shared/src/models/PushPlanNew';

// Hooks
import useQueryFilters, { IUseQueryFiltersState } from '../../../hooks/useQueryFilters';

export default ({
  onReload,
  setFilters,
  handlers,
}: {
  onReload: () => void;
  setFilters: (payload: IUseQueryFiltersState) => void;
  handlers: {
    getListData: () => Promise<IResponse<IPushPlanStatusRadio>>;
  };
}) => {
  const [state, setState] = useState<IPushPlanStatusRadio>({
    total: 0,
    [EPushPlanStatus.PLANNING]: 0,
    [EPushPlanStatus.PAUSE]: 0,
    [EPushPlanStatus.SUCCESS]: 0,
    [EPushPlanStatus.FAIL]: 0,
    [EPushPlanStatus.PUSHING]: 0,
    [EPushPlanStatus.DELETE]: 0,
  });
  const [filters] = useQueryFilters();

  const list = useMemo(() => {
    return [
      {
        label: '全部',
        value: 'all',
        icon: 'task-bg',
        num: state.total,
        iconColor: undefined,
      },
      {
        num: state.planning,
        ...PushPlanModel.getStatusInfo(EPushPlanStatus.PLANNING),
      },
      {
        num: state.pushing,
        ...PushPlanModel.getStatusInfo(EPushPlanStatus.PUSHING),
      },
      {
        num: state.pause,
        ...PushPlanModel.getStatusInfo(EPushPlanStatus.PAUSE),
      },
      {
        num: state.success,
        ...PushPlanModel.getStatusInfo(EPushPlanStatus.SUCCESS),
      },
      {
        num: state.fail,
        ...PushPlanModel.getStatusInfo(EPushPlanStatus.FAIL),
      },
    ];
  }, [state.fail, state.pause, state.planning, state.pushing, state.success, state.total]);
  const current = useMemo(() => {
    const item = filters.find((newItem) => newItem.code === EGetPushPlanListFiltersCode.STATUS);

    return item ? item.data : 'all';
  }, [filters]);

  const initData = usePersistFn(async () => {
    const res = await handlers.getListData();
    setState(res.data);
  });

  const handleStatusRadioItemTap = usePersistFn((value: string) => {
    // CANDO: 临时是覆盖模式
    setFilters(value === 'all' ? [] : [{ code: EGetPushPlanListFiltersCode.STATUS, data: value as EPushPlanStatus }]);
    onReload();
  });

  return {
    list,
    current,
    initData,
    handleStatusRadioItemTap,
  };
};
