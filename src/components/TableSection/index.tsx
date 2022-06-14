import { ColumnProps } from '@alifd/next/types/table';
import { Pagination, PaginationProps, Table, TableProps } from '@cool/cool-ui';
import React, { CSSProperties, PropsWithChildren, ReactNode } from 'react';

export function render(cellFunc: ColumnProps['cell'], ...args: [val: any, itemIdx: number, record: any]) {
  return typeof cellFunc === 'function' ? cellFunc(...args) : cellFunc;
}

export type AdvanceColumnProps = ColumnProps & {
  summaryCell?: ColumnProps['cell'];
};

// column 含有summaryCell优先渲染 没有才渲染原来的cell
export function addSummary(columnPayload: AdvanceColumnProps[], totalNum: number) {
  const result: AdvanceColumnProps[] = columnPayload.map((item) => {
    return {
      ...item,
      cell: (val: any, itemIdx: number, record: any) => {
        let cellFunc = item.cell;
        if (itemIdx === totalNum && item.summaryCell) {
          cellFunc = item.summaryCell;
        }
        return render(cellFunc, val, itemIdx, record);
      },
    };
  });
  return result;
}

// 根据compareList的值选择 渲染一份还是两份的cell
export function addCompare(columnPayload: ColumnProps[], compareList: any[], totalNum: number) {
  const result: ColumnProps[] = columnPayload.map((item) => {
    return {
      ...item,
      cell: (val, itemIdx, record) => {
        if (itemIdx === totalNum) {
          return render(item.cell, val, itemIdx, record);
        }

        const compareItem = compareList[itemIdx];
        return [record, ...(compareItem ? [compareItem] : [])].map((itemItem, itemIndex) => {
          return (
            // eslint-disable-next-line react/no-array-index-key
            <div key={`${itemItem.endTime}-${itemIndex}`}>
              {render(item.cell, itemItem[item.dataIndex!], itemIdx, itemItem)}
            </div>
          );
        });
      },
    };
  });
  return result;
}

function TableSection({
  title,
  children,
  tableProps,
  paginationProps,
  tableTheme = 1,
  style,
  headerRight,
}: PropsWithChildren<{
  title: string | ReactNode;
  paginationProps?: PaginationProps;
  tableProps: TableProps;
  tableTheme?: 1 | 2;
  style?: CSSProperties;
  headerRight?: ReactNode;
}>) {
  return (
    <div className={`next-table-theme-${tableTheme}`} style={style}>
      <header className="next-table-wrapper-header">
        <b className="next-table-wrapper-header-title">{title}</b>
        <div>{headerRight}</div>
      </header>
      <Table {...tableProps}>{children}</Table>

      {paginationProps && (
        <footer className="next-table-wrapper-footer">
          共 {paginationProps.total} 条
          <Pagination
            size="small"
            shape="no-border"
            showJump={false}
            className="next-pagination-no-border"
            {...paginationProps}
            type="normal"
          />
        </footer>
      )}
    </div>
  );
}

export default TableSection;
