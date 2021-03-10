import { IOfficialAccountExtraItem } from '../../models/OfficialAccount';
import React from 'react';
import './index.scss';

function OfficialAccountList(props: {
  list: IOfficialAccountExtraItem[];
  current: number;
  onChange: (id: number) => void;
}) {
  const { list, current, onChange } = props;

  function changeCheck(id: number) {
    if (current === id) return;
    onChange(id);
  }

  return (
    <div className="official-account-list">
      <div className="official-account-list-title">公众号列表</div>

      <div className="official-account-list-box">
        <ul className="official-account-list-content">
          {list.map((item) => {
            const isChecked = item.id === current;
            return (
              <li
                key={item.id}
                className="official-account-item-content"
                style={{
                  backgroundColor: isChecked ? 'rgba(34,84,244,0.06)' : '',
                }}
                onClick={() => changeCheck(item.id)}
              >
                <i
                  className="official-account-item-avatar"
                  style={{
                    backgroundImage: `url(${item.headImg})`,
                  }}
                />
                <div className="official-account-item-other">
                  <div
                    className="official-account-item-name"
                    style={{
                      color: isChecked ? '#2254F4' : '#4E565D',
                    }}
                  >
                    {item.nickname}
                  </div>

                  {item.updateTime && <div className="official-account-item-updatetime">{item.updateTime}</div>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default OfficialAccountList;
