import { Progress } from '@cool/cool-ui';
import React, { CSSProperties } from 'react';

import getThousandText from '@/subtree/shared/src/libs/getThousandText';

const TableProcess = ({ percent }: { percent: number }) => {
  return (
    <div
      className="mr1n"
      style={{
        height: '32px',
        width: '32px',
      }}
    >
      <Progress
        percent={percent}
        shape="circle"
        size="small"
        style={{ transform: 'scale(0.32)', transformOrigin: '0 0' }}
        textRender={() => <span style={{ fontSize: '30px', opacity: 0.6 }}>{percent.toFixed(0)}%</span>}
      />
    </div>
  );
};

const styles: Record<string, CSSProperties> = {
  Num: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '110px',
  },
};

const PushPlanTablePushNum = ({
  actualNum,
  accruedNum,
  showProcess = true,
}: {
  actualNum: number;
  accruedNum: number;
  showProcess?: boolean;
}) => {
  const actualNumText = actualNum > 0 ? getThousandText(actualNum) : '-';
  const accruedNumText = getThousandText(accruedNum);

  return (
    <div className="flex flex-y-center">
      {showProcess && <TableProcess percent={(actualNum / accruedNum) * 100} />}
      <div style={styles.Num}>
        <div style={{ minWidth: '50px', textAlign: 'right' }}>{actualNumText}</div>
        <div style={{ opacity: 0.5, margin: '0 4px' }}>/</div>
        <div style={{ minWidth: '50px' }}>{accruedNumText}</div>
      </div>
    </div>
  );
};
export default PushPlanTablePushNum;
