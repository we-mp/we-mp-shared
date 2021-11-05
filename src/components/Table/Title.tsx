import React from 'react';

const TableTitle = ({ title, subTitle }: { title: string; subTitle?: string }) => {
  return (
    <>
      {title}
      {subTitle && (
        <span
          style={{
            display: 'inline-block',
            transform: 'scale(0.8)',
            fontWeight: 'normal',
          }}
        >
          {subTitle}
        </span>
      )}
    </>
  );
};

export default TableTitle;
