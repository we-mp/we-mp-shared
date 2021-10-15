/* eslint-disable @typescript-eslint/indent */
import { useMemo } from 'react';
import { EPushPlanItemType } from '../models/PushPlanNew';
import { EGetPushPlanListFiltersCode, IGetPushPlanListFilters } from '../services/Push';
import useQueryFilters from './useQueryFilters';
import useQueryPageInfo from './useQueryPageInfo';
import { usePersistFn } from 'cool-hooks';

const usePushTab = () => {
  const [filters, setFilters] = useQueryFilters<IGetPushPlanListFilters[]>([]);
  const [, setPageInfo] = useQueryPageInfo();
  const currentTabKey = useMemo(() => {
    return filters.find((item) => item.code === EGetPushPlanListFiltersCode.TYPE)?.data ?? 'all';
  }, [filters]);
  const handleTabChange = usePersistFn((key: EPushPlanItemType) => {
    // STEP: 重置筛选条件
    setFilters(
      key === EPushPlanItemType.ALL
        ? undefined
        : [
            {
              code: EGetPushPlanListFiltersCode.TYPE,
              data: key,
            },
          ],
    );

    // STEP: 分页
    setPageInfo({ page: 1 });
  });

  return {
    currentTabKey,
    handleTabChange,
  };
};

export default usePushTab;
