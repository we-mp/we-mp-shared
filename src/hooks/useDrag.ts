import { IDragPosition } from '@/components/DragBox';
import { usePersistFn } from 'cool-hooks';
import { useState } from 'react';
import officialPosition from '../libs/officialPosition';

export interface IDragStartInfo {
  groupId: number;
  id: number;
}

export type IDragEndInfo = IDragStartInfo & {
  position: IDragPosition;
};

export default () => {
  const [dragStartInfo, setDragStartInfo] = useState<IDragStartInfo>({
    groupId: -1,
    id: -1,
  });
  const [dragEndInfo, setDragEndInfo] = useState<IDragEndInfo>({
    groupId: -1,
    id: -1,
    position: '',
  });

  function resetDragInfo() {
    setDragStartInfo({
      groupId: -1,
      id: -1,
    });
    setDragEndInfo({
      groupId: -1,
      id: -1,
      position: '',
    });
  }

  const handleDragStart = usePersistFn((groupId, id) => {
    setDragStartInfo({
      groupId,
      id,
    });
  });

  const handleDragTargetUpdate = usePersistFn((groupId, id, position) => {
    setDragEndInfo({
      groupId,
      id,
      position,
    });
  });

  const handleDragEnd = usePersistFn(
    (
      onMoveTo: (groupId: number, id: number) => void,
      onMoveOut: (groupId: number, ids: number[]) => void,
      onResetConfig: () => void,
    ) => {
      const { groupId: currentGroupId, id: currentId } = dragStartInfo;
      const { groupId: targetGroupId, id: targetId, position: targetPosition } = dragEndInfo;

      if (targetPosition === '') {
        if (targetGroupId > 0 && targetGroupId !== currentGroupId) {
          onMoveTo(targetGroupId, currentId);
        } else if (targetGroupId === 0) {
          onMoveOut(targetGroupId, [currentId]);
        }
        onResetConfig();
        return;
      }

      if (currentGroupId === targetGroupId) {
        officialPosition.updatePosition({
          currentId,
          targetId,
          isLeft: targetPosition === 'left',
        });
        resetDragInfo();
        onResetConfig();
        return;
      }

      if (targetGroupId > 0) {
        onMoveTo(targetGroupId, currentId);
      } else {
        onMoveOut(currentGroupId, [currentId]);
      }

      officialPosition.updatePosition({
        currentId,
        targetId,
        isLeft: targetPosition === 'left',
      });
      resetDragInfo();
    },
  );

  return {
    handleDragStart,
    handleDragTargetUpdate,
    handleDragEnd,
  };
};
