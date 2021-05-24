import { Pagination } from '@cool/cool-ui';
import React from 'react';

export default ({ total, page, onChange }: { total: number; page: number; onChange: (page: number) => void }) => {
  return (
    <div className="flex flex-y-center flex-between">
      <div style={{ opacity: 0.5, fontSize: '12px' }}>共 {total} 条</div>
      <div>
        <Pagination
          type="normal"
          defaultCurrent={page}
          size="small"
          shape="no-border"
          showJump={false}
          total={total}
          pageSize={10}
          current={page}
          className="next-pagination-no-border"
          onChange={onChange}
        />
      </div>
    </div>
  );
};
