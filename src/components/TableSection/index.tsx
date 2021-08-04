import { Pagination, PaginationProps, Table, TableProps } from '@cool/cool-ui';
import React, { PropsWithChildren } from 'react';

function TableSection({
  title,
  children,
  tableProps,
  paginationProps,
  tableTheme = 1,
}: PropsWithChildren<{
  title: string;
  paginationProps?: PaginationProps;
  tableProps: TableProps;
  tableTheme?: 1 | 2;
}>) {
  return (
    <div className={`next-table-theme-${tableTheme}`}>
      <header className="next-table-wrapper-header">
        <b className="next-table-wrapper-header-title">{title}</b>
      </header>
      <Table {...tableProps}>{children}</Table>

      {paginationProps && (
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
      )}
    </div>
  );
}

export default TableSection;
