import FormDialog from '@/subtree/shared/src/components/FormDialog';
import { IRolePermissionItem } from '@/subtree/shared/src/models/Member';
import { form, Tree } from '@cool/cool-ui';
import { createComponentApi, usePersistFn } from 'cool-hooks';
import { forwardRef, PropsWithChildren, useEffect, useState } from 'react';
import styles from './index.module.scss';

const { Checkbox } = form;

interface IProps {
  title?: string;
  list: IRolePermissionItem[];
  onClose?: () => void;
}

interface IPermissionTreeDataItem {
  label: string;
  value: string;
  child?: IPermissionTreeDataItem[];
}

const UserPermissionPop = ({ title = '权限', list, onClose }: PropsWithChildren<IProps>) => {
  const [permissionList, setPermissionList] = useState<IPermissionTreeDataItem[]>([]);

  const initPermissionList = usePersistFn(() => {
    const tempCheckKeys: string[] = [];
    const tempPermissionList = list.map((item, index) => {
      if (item.open) {
        tempCheckKeys.push(`0-${index}`);
      }
      return {
        label: item.name,
        value: item.key,
        icon: (
          <>
            <Checkbox checked={item.open} className={styles.CustomCheckbox} />
          </>
        ),
        children: item.child?.map((childItem, childIndex) => {
          if (childItem.open) {
            tempCheckKeys.push(`0-${index}-${childIndex}`);
          }
          return {
            label: childItem.name,
            value: childItem.key,
            icon: (
              <>
                <Checkbox checked={childItem.open} className={styles.CustomCheckbox} />
              </>
            ),
          };
        }),
      };
    });
    setPermissionList(tempPermissionList);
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
        <Tree selectable={false} defaultExpandAll dataSource={permissionList} style={{ width: '100%' }} />
      </div>
    </FormDialog>
  );
};

const UserPermissionPopRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>((props, ref) => {
  return <UserPermissionPop {...props} />;
});

export const UserPermissionPopApi = createComponentApi(UserPermissionPopRef);

export default UserPermissionPop;
