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

  function resetDragStartInfo() {
    setDragStartInfo({
      groupId: -1,
      id: -1,
    });
  }

  function resetDragEndInfo() {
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
      onMoveTo: (targetGroupId: number, id: number) => void,
      onMoveOut: (groupId: number, officialIds: number[]) => void,
      onResetConfig: () => void,
    ) => {
      if (dragEndInfo.position === '') return;

      if (dragStartInfo.groupId === dragEndInfo.groupId) {
        officialPosition.updatePosition({
          currentId: dragStartInfo.id,
          targetId: dragEndInfo.id,
          isLeft: dragEndInfo.position === 'left',
        });
        resetDragStartInfo();
        resetDragEndInfo();
        onResetConfig();
        return;
      }

      if (dragEndInfo.groupId > 0) {
        onMoveTo(dragEndInfo.groupId, dragStartInfo.id);
      } else {
        onMoveOut(dragStartInfo.groupId, [dragStartInfo.id]);
      }

      officialPosition.updatePosition({
        currentId: dragStartInfo.id,
        targetId: dragEndInfo.id,
        isLeft: dragEndInfo.position === 'left',
      });
      resetDragStartInfo();
      resetDragEndInfo();
    },
  );

  return {
    handleDragStart,
    handleDragTargetUpdate,
    handleDragEnd,
  };
};
