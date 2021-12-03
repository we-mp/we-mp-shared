import FormDialog from '@/subtree/shared/src/components/FormDialog';
import { IRolePermissionItem } from '@/subtree/shared/src/models/Member';
import { Tree } from '@cool/cool-ui';
import { createComponentApi, usePersistFn } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, useEffect, useState } from 'react';

interface IProps {
  title?: string;
  list: IRolePermissionItem[];
  onClose?: () => void;
}

interface ITreeItem {
  label: string;
  key: string;
  disabled?: boolean;
  children?: ITreeItem[];
}

function getTreeList(list: IRolePermissionItem[]) {
  const result: ITreeItem[] = [];
  list.forEach((item) => {
    result.push({
      label: item.name,
      key: item.key,
      // disabled: !item.open,
      disabled: true,
      children: item.child ? getTreeList(item.child) : [],
    });
  });

  return result;
}

function getCheckedKeys(list: IRolePermissionItem[]) {
  let result: string[] = [];
  list.forEach((item) => {
    if (item.open) {
      result.push(item.key);
    }

    if (item.child) {
      result = result.concat(getCheckedKeys(item.child));
    }
  });

  return result;
}

const UserPermissionPop = ({ title = '权限', list, onClose }: PropsWithChildren<IProps>) => {
  const [treeList, setTreeList] = useState<ITreeItem[]>([]);
  const [checkedKeys, setCheckedKeys] = useState<string[]>([]);

  const initPermissionList = usePersistFn(() => {
    const treeListResult = getTreeList(list);
    const checkedKeysResult = getCheckedKeys(list);
    setTreeList(treeListResult);
    setCheckedKeys(checkedKeysResult);
  });

  useEffect(() => {
    initPermissionList();
  }, [list, initPermissionList]);

  return (
    <FormDialog
      title={title}
      cancelProps={{ style: { display: 'none' } }}
      okProps={{
        onClick: () => {
          onClose?.();
        },
      }}
    >
      <div style={{ padding: '0 24px 24px' }}>
        <Tree
          isPreview
          selectable={false}
          checkable
          editable={false}
          checkedKeys={checkedKeys}
          defaultExpandAll
          dataSource={treeList}
          style={{ width: '100%' }}
        />
      </div>
    </FormDialog>
  );
};

const UserPermissionPopRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>((props, ref) => {
  return <UserPermissionPop {...props} />;
});

export const UserPermissionPopApi = createComponentApi(UserPermissionPopRef);

export default UserPermissionPop;
