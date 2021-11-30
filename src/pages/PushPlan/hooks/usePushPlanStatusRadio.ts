import { usePersistFn } from 'cool-hooks';
import { useState, useMemo } from 'react';

import { EGetPushPlanListFiltersCode, IGetPushPlanListFilters } from '@/subtree/shared/src/services/Push';
import PushPlanModel, {
  IPushPlanStatusRadio,
  EPushPlanStatus,
  EPushPlanItemType,
} from '@/subtree/shared/src/models/PushPlanNew';

// Hooks
import useQueryFilters from '../../../hooks/useQueryFilters';

export default ({
  onReload,
  handlers,
}: {
  onReload: () => void;
  handlers: {
    getListData: ({
      type,
      roleType,
    }: {
      type?: EPushPlanItemType;
      roleType?: string;
    }) => Promise<IResponse<IPushPlanStatusRadio>>;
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
  const [filters, setFilters, getCurrentFiltersValue] = useQueryFilters<IGetPushPlanListFilters[]>([]);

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

  const initData = usePersistFn(async (roleType?: string) => {
    const typeFilter = getCurrentFiltersValue().find((item) => item.code === EGetPushPlanListFiltersCode.TYPE);

    const res = await handlers.getListData({ type: typeFilter?.data as EPushPlanItemType, roleType });
    setState(res.data);
  });

  const handleStatusRadioItemTap = usePersistFn((value: string) => {
    setFilters((currentFilters) => {
      const result = [...currentFilters];
      const oldItemIdx = result.findIndex((item) => item.code === EGetPushPlanListFiltersCode.STATUS);

      result[oldItemIdx === -1 ? result.length : oldItemIdx] = {
        code: EGetPushPlanListFiltersCode.STATUS,
        data: value as EPushPlanStatus,
      };

      // CONDI: 如果是all => 去除筛选，因为是默认的
      if (value === 'all') {
        const itemAllIdx = result.findIndex((item) => item.code === EGetPushPlanListFiltersCode.STATUS);
        if (itemAllIdx !== -1) {
          result.splice(itemAllIdx, 1);
        }
      }

      return result;
    });

    onReload();
  });

  return {
    list,
    current,
    initData,
    handleStatusRadioItemTap,
  };
};
