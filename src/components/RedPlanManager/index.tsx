import { Divider } from '@cool/cool-ui';
import { createComponentApi } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, useImperativeHandle } from 'react';

// Comps
import Gallery from './Gallery';
import Manager from '../Manager';
import { IRedPlanItem } from '@/models/Red';

export interface IRedPlanManagerProps {
  onItemTap?: (item: IRedPlanItem) => void;
  onClose?: () => void;
}

const RedPlanManager = forwardRef<{ close: () => void }, PropsWithChildren<IRedPlanManagerProps>>(
  ({ onItemTap, onClose }, ref) => {
    useImperativeHandle(ref, () => ({
      close: () => {
        onClose?.();
      },
    }));

    return (
      <Manager
        title="红包方案管理器"
        navList={[{ value: 'red', label: '方案列表' }]}
        currentNav="red"
        listView={
          <div
            style={{
              padding: '0 24px',
              width: 717 + 48,
            }}
          >
            <Divider />
            <Gallery onItemTap={onItemTap} />
          </div>
        }
      />
    );
  },
);

export default RedPlanManager;

export const IRedPlanManager = createComponentApi(RedPlanManager);
