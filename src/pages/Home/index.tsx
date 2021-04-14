import { useHistory } from 'ice';
import { useSearchQuery } from 'cool-hooks';
import { layout, Button } from '@cool/cool-ui';
import React, { useEffect, useState } from 'react';

import { IPushPlanItemTypeWithAll } from '@/models/Plan';

// Comps
import Plan from '../Plan';

const NAV_TYPES: IPushPlanItemTypeWithAll[] = ['all', 'regular', 'loop'];

function HeaderRight() {
  const history = useHistory();

  function createPlan() {
    history.push('/plan/create');
  }

  return (
    <Button size="large" type="primary" onClick={createPlan}>
      + 新建计划
    </Button>
  );
}

export default function Home() {
  const [navActiveIdx, setNavActiveIdx] = useState(0);
  const [query, setQuery] = useSearchQuery<{
    type: IPushPlanItemTypeWithAll;
    page: number;
  }>({
    type: 'all',
    page: 1,
  });

  useEffect(() => {
    if (!query.type) return;
    setNavActiveIdx(NAV_TYPES.indexOf(query.type as IPushPlanItemTypeWithAll));
  }, [query.type]);

  return (
    <div
      style={{
        paddingBottom: '64px',
      }}
    >
      <layout.PageHeader
        title="智能推送"
        desc="推送给48小时内交互过的用户，不限制推送次数和消息内容，支持多种智能推送方案"
        navList={[
          {
            name: '全部计划',
          },
          {
            name: '定期计划',
          },
          {
            name: '周期计划',
          },
        ]}
        navActiveIdx={navActiveIdx}
        right={<HeaderRight />}
        onNavItemTap={(itemIdx) => {
          setNavActiveIdx(itemIdx);
          setQuery({
            type: NAV_TYPES[itemIdx],
            page: '1',
          });
        }}
      />

      <Plan />
    </div>
  );
}
