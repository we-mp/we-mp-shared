import { useState } from 'react';
import { usePersistFn } from 'cool-hooks';

import { IPushPlanItem } from '@/subtree/shared/src/models/PushPlanNew';
import { IGetPushPlanListFilters } from '@/subtree/shared/src/services/Push';
import useQueryFilters from '../../../hooks/useQueryFilters';

export default ({
  handlers,
}: {
  handlers: {
    getList: (
      page?: number,
      {
        pageSize,
        filters,
      }?: {
        pageSize?: number | undefined;
        filters?: IGetPushPlanListFilters[] | undefined;
      },
    ) => Promise<IResponse<IPage<IPushPlanItem>>>;
  };
}) => {
  const [listInfo, setListInfo] = useState<IPage<IPushPlanItem>>({
    list: [],
    last: false,
    total: 0,
    page: 0,
    pageSize: 10,
  });
  const [, , getCurrentFilters] = useQueryFilters<IGetPushPlanListFilters[]>([]);

  const initData = usePersistFn(
    async (
      page = 1,
      {
        pageSize,
      }: {
        pageSize?: number;
      } = {},
    ) => {
      // STEP: 程序是以0开始
      const nextPage = Math.max(page - 1, 0);

      const { data: res } = await handlers.getList(nextPage, {
        filters: getCurrentFilters(),
        pageSize,
      });
      setListInfo(res);
    },
  );

  return {
    listInfo,
    initData,
  };
};
