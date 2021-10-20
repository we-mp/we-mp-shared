import getPrevOrNextDateText from '@/subtree/shared/src/libs/getPrevOrNextDateText';
import dayjs from 'dayjs';
import React from 'react';
import TableText from '@/subtree/shared/src/components/Table/Text';

const TableTime = ({ val, showTime }: { val: number; showTime?: 'prev' | 'next' }) => {
  const dateText = getPrevOrNextDateText(val);
  let text = dateText.text || '';
  let date = dayjs(val).format('YYYY-MM-DD HH:mm');

  if (val === 0) {
    text = '';
    date = '-';
  } else if (showTime === 'prev') {
    if (!dateText.isPrev) {
      text = '';
      date = '-';
    }
  } else if (showTime === 'next') {
    if (dateText.isPrev) {
      text = '';
      date = '-';
    }
  }

  return (
    <div style={{ minWidth: '110px' }}>
      <TableText opacity={0.8}>{date}</TableText>
      <div
        style={{
          marginTop: '4px',
        }}
      />
      <TableText opacity={0.5} fontSize={12}>
        {text}
      </TableText>
    </div>
  );
};

export default TableTime;
