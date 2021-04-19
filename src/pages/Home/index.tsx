import { useHistory } from 'ice';
import { layout, Button } from '@cool/cool-ui';
import React from 'react';
import Plan from '@/subtree/shared/src/pages/Plan';

// Comps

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
  return (
    <div
      style={{
        paddingBottom: '64px',
      }}
    >
      <layout.PageHeader
        title="群发推送"
        desc="使用微信默认群发接口推送，服务号限制1个月4次，订阅号限制1天1次"
        navList={[
          {
            name: '全部计划',
          },
        ]}
        navActiveIdx={0}
        right={<HeaderRight />}
      />

      <Plan />
    </div>
  );
}
