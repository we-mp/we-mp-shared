import React from 'react';
import { Grid } from '@cool/cool-ui';

import editorStore from '@/pages/PlanEditor/editorStore';

// Comps
import DataItem from '../DataItem';
import PlanRecord from '@/subtree/shared/src/pages/PlanRecord';

import styles from './index.module.scss';

const { Row, Col } = Grid;

const Data = () => {
  const storeState = editorStore.useState();

  const { totalPushNum, totalFailNum, totalAccruedNum, totalActualNum } = storeState.planInfo;

  return (
    <Row gutter={16} className={'-ml3n'}>
      <Col className={`${styles.DataItemCol} `}>
        <DataItem title="总推送次数" num={totalPushNum} />
      </Col>
      <Col className={`${styles.DataItemCol} `}>
        <DataItem
          title="总推送成功率"
          num={(!totalFailNum && !totalPushNum ? 0 : (1 - totalFailNum / totalPushNum) * 100).toFixed(2)}
          unit="%"
        />
      </Col>
      <Col className={`${styles.DataItemCol} `}>
        <DataItem
          title="总推送人数(实际/预估)"
          num={String(totalActualNum).replace(new RegExp('(\\d)(?=(\\d{3})+$)', 'ig'), '$1,')}
          subNum={String(totalAccruedNum).replace(new RegExp('(\\d)(?=(\\d{3})+$)', 'ig'), '$1,')}
          iconColor="#90C38B"
          tip="由于微信本身的推送策略，会出现部分用户未推送成功的情况"
        />
      </Col>
      <Col className={`${styles.DataItemCol} `}>
        <DataItem
          title="总推送人数触达率"
          num={(!totalActualNum && !totalAccruedNum ? 0 : (totalActualNum / totalAccruedNum) * 100).toFixed(2)}
          unit="%"
          iconColor="#ef7354"
        />
      </Col>
    </Row>
  );
};

export default () => {
  return (
    <div style={{ maxWidth: '1300px', margin: '0 auto' }} className="pb4n">
      <div className="pt3n" />
      <div className="ml5n mr5n">
        <Data />
        <div className="pt2n" />
        <PlanRecord />
      </div>
    </div>
  );
};
