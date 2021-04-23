import { IDragPosition } from '@/components/DragBox';
import {
  IGroupOfficeAccountItem,
  IGroupOfficeAccountList,
  IOfficeAccountItem,
} from '@/subtree/shared/src/models/OfficialAccount';
import { usePersistFn } from 'cool-hooks';
import { useState } from 'react';

export interface IDragStartInfo {
  groupId: number;
  id: number;
}

export type IDragEndInfo = IDragStartInfo & {
  position: IDragPosition;
};

export interface IOfficialAccountPosition {
  id: number;
  list: number[];
}

function setConfigPosition(rawList: IOfficeAccountItem[], configList: number[]) {
  let list: IOfficeAccountItem[] = [];
  // 有主号
  const masterIdx = rawList.findIndex((rawItem) => rawItem.isMaster);
  if (masterIdx >= 0) {
    list.unshift(rawList.splice(masterIdx, 1)[0]);
  }

  configList.forEach((configItem) => {
    const idx = rawList.findIndex((rawItem) => rawItem.id === configItem);
    if (idx < 0) return;
    list.push(rawList.splice(idx, 1)[0]);
  });

  list = list.concat(rawList);
  return list;
}

function setPosition(res: IGroupOfficeAccountList) {
  const result: IGroupOfficeAccountList = res;

  // STEP: 从本地去除位置表
  const position = localStorage.getItem('officialPositionConfig');
  if (position) {
    const positionList = JSON.parse(position) as IOfficialAccountPosition[];
    result.list = res.list.map((item) => {
      const currentConfig = positionList.find((configItem) => configItem.id === item.id);
      if (!currentConfig) return item;

      return {
        ...item,
        officialInfoList: setConfigPosition(item.officialInfoList, currentConfig.list),
      };
    });
  }

  return result;
}

function updateOfficialPositionConfig(positionConfigList: IOfficialAccountPosition[]) {
  localStorage.setItem('officialPositionConfig', JSON.stringify(positionConfigList));
}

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

  const updateGroupPosition = usePersistFn((rawList: IGroupOfficeAccountItem[]) => {
    const { id: dragStartId } = dragStartInfo;
    const { groupId: dragEndGroupId, id: dragEndId, position: dragEndPosition } = dragEndInfo;

    const positionConfigList = rawList.map((item) => {
      const { id, officialInfoList } = item;
      const result: { id: number; list: number[] } = {
        id,
        list: [],
      };

      // 同组内移动，不考虑其他组
      if (id !== dragEndGroupId) {
        result.list = officialInfoList.map((officialItem) => officialItem.id);
      } else {
        const list: number[] = [];

        officialInfoList.forEach((officialItem) => {
          if (dragStartId === officialItem.id) return;
          list.push(officialItem.id);

          if (officialItem.id === dragEndId && (officialItem.isMaster || dragEndPosition === 'right')) {
            list.push(dragStartId);
          } else if (officialItem.id === dragEndId && dragEndPosition === 'left') {
            const tempId = list.pop();
            list.push(dragStartId);
            tempId && list.push(tempId);
          }
        });

        result.list = list;
      }

      return result;
    });

    updateOfficialPositionConfig(positionConfigList);
  });

  const updateOfficialPosition = usePersistFn((rawList: IGroupOfficeAccountItem[]) => {
    const { groupId: dragStartGroupId, id: dragStartId } = dragStartInfo;
    const { groupId: dragEndGroupId, id: dragEndId, position: dragEndPosition } = dragEndInfo;

    const positionConfigList = rawList.map((item) => {
      const { id, officialInfoList } = item;
      const result: { id: number; list: number[] } = {
        id,
        list: [],
      };

      const list: number[] = [];

      officialInfoList.forEach((officialItem) => {
        if (id === dragStartGroupId && officialItem.id === dragStartId) return;
        list.push(officialItem.id);

        if (
          id === dragEndGroupId &&
          officialItem.id === dragEndId &&
          (dragEndPosition === 'right' || officialItem.isMaster)
        ) {
          list.push(dragStartId);
        } else if (id === dragEndGroupId && officialItem.id === dragEndId && dragEndPosition === 'left') {
          const tempId = list.pop();
          list.push(dragStartId);
          tempId && list.push(tempId);
        }
      });

      result.list = list;
      return result;
    });

    updateOfficialPositionConfig(positionConfigList);
  });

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
      list: IGroupOfficeAccountItem[],
      onMoveTo: (targetGroupId: number, id: number) => void,
      onMoveOut: (groupId: number, officialIds: number[]) => void,
      onReload: () => void,
    ) => {
      if (dragEndInfo.position === '') return;

      if (dragStartInfo.groupId === dragEndInfo.groupId) {
        updateGroupPosition(list);
        resetDragStartInfo();
        resetDragEndInfo();
        onReload();
        return;
      }

      if (dragEndInfo.groupId > 0) {
        onMoveTo(dragEndInfo.groupId, dragStartInfo.id);
      } else {
        onMoveOut(dragStartInfo.groupId, [dragStartInfo.id]);
      }

      updateOfficialPosition(list);
      resetDragStartInfo();
      resetDragEndInfo();
    },
  );

  return {
    setPosition,
    handleDragStart,
    handleDragTargetUpdate,
    handleDragEnd,
  };
};
