import { Pagination, PaginationProps, Table, TableProps } from '@cool/cool-ui';
import React, { PropsWithChildren } from 'react';

function TableSection({
  title,
  children,
  tableProps,
  paginationProps,
}: PropsWithChildren<{ title: string; paginationProps: PaginationProps; tableProps: TableProps }>) {
  return (
    <div className="next-table-theme-1">
      <header className="next-table-wrapper-header">
        <b className="next-table-wrapper-header-title">{title}</b>
      </header>
      <Table {...tableProps}>{children}</Table>

      <footer className="next-table-wrapper-footer">
        共 {paginationProps.total} 条
        <Pagination
          type="normal"
          size="small"
          shape="no-border"
          showJump={false}
          className="next-pagination-no-border"
          {...paginationProps}
        />
      </footer>
    </div>
  );
}

export default TableSection;
