import { IPushPlanItem } from '@/subtree/shared/src/models/PushPlanNew';
import { Balloon } from '@cool/cool-ui';
import React, { CSSProperties } from 'react';

const styles: Record<string, CSSProperties> = {
  Item: {
    backgroundColor: '#f7f8f9',
    border: '2px solid #fff',
  },
  MoreIcon: {
    backgroundColor: '#f7f8f9',
    border: '2px solid #fff',
    fontSize: '12px',
    color: '#76757b',
    lineHeight: '30px',
    textAlign: 'center',
  },
};

const TableOfficialList = ({ val = [] }: { val: IPushPlanItem['officialList'] }) => {
  return (
    <div
      style={{
        width: '150px',
      }}
    >
      <Balloon.Tooltip
        className="next-tooltip-black"
        align="r"
        popupProps={{
          offset: [24, 0],
        }}
        trigger={
          <div
            style={{
              display: 'flex',
              width: 'max-content',
            }}
          >
            {val.slice(0, 5).map((item) => {
              return (
                <div
                  key={item.id}
                  style={{ ...styles.Item, backgroundImage: `url(${item.headImg})` }}
                  className={'avatar4n -mr2n'}
                />
              );
            })}
            {val.length > 5 && (
              <div style={styles.MoreIcon} className={'avatar4n -mr2n'}>
                +{val.length - 5}
              </div>
            )}
          </div>
        }
      >
        <>
          {val.map((item) => {
            return <div key={item.id}> • {item.nickname}</div>;
          })}
        </>
      </Balloon.Tooltip>
    </div>
  );
};

export default TableOfficialList;
