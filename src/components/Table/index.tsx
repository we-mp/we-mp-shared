import React from 'react';

import { Table as TableOrigin, TableProps } from '@cool/cool-ui';
import NameEditor from './comps/NameEditor';
import DeleteBtn from './comps/DeleteBtn';

const Table = (tableProps: TableProps) => <TableOrigin {...tableProps} />;

Table.NameEditor = NameEditor;
Table.DeleteBtn = DeleteBtn;

Table.Column = TableOrigin.Column;
Table.ColumnGroup = TableOrigin.ColumnGroup;
Table.GroupHeader = TableOrigin.GroupHeader;
Table.GroupFooter = TableOrigin.GroupFooter;
Table.StickyLock = TableOrigin.StickyLock;
Table.Base = TableOrigin.Base;

export default Table;
