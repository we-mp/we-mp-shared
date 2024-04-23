import MaterialService, { IMaterialInsertReq, IMaterialListRes } from '../../services/material';
import EmptyContent from './EmptyContent';
import { getView } from './View';
import MaterialViewWrapper from './ViewWrapper';
import produce from 'immer';
import handleWrapper from '../../libs/handleWrapper';
import React from 'react';
import MaterialEditor from './EditPop';

function MaterialList({
  dataSource = [],
  mode = 'single',
  checkedValue,
  itemSize,
  showType,
  showController,
  refreshAsync,
  onCheckedValueChange,
  onItemNameChange,
}: {
  dataSource?: IMaterialListRes['list'];
  mode?: string;
  checkedValue?: number[];
  itemSize?: number;
  showType?: boolean;
  showController?: boolean;
  refreshAsync?: () => void;
  onCheckedValueChange?: (ids: number[], type: string) => void;
  onItemNameChange?: (name: string, index: number) => void;
}) {
  if (!dataSource.length) {
    return <EmptyContent />;
  }

  return (
    <div className="flex flex-wrap gap-4">
      {dataSource.map((item, itemIdx) => {
        if (!item.type) return null;

        const View = getView({ type: item.type });

        const link = {
          video: item.video?.link,
          image: item.image?.link,
          voice: item.audio?.link,
        }[item.type];

        return (
          <MaterialViewWrapper
            // {...props}
            key={`${item.type}-${item.id}`}
            name={item.name || ''}
            id={item.id!}
            onRefresh={refreshAsync}
            type={item.type}
            link={link}
            size={itemSize}
            showType={showType}
            showController={showController}
            onCopy={() => {
              if (!item.type) return;
              MaterialEditor.show({
                mode: 'create',
                type: item.type,
                defaultValue: item as IMaterialInsertReq,
                onSuccess: refreshAsync,
              });
            }}
            onNameChange={(name) => {
              handleWrapper(MaterialService.Update, {
                payload: { ...item, name },
                onSuccess() {
                  onItemNameChange?.(name, itemIdx);
                },
              });
            }}
            onEdit={() => {
              if (!item.type) return;
              MaterialEditor.show({
                mode: 'edit',
                type: item.type,
                defaultValue: item as IMaterialInsertReq,
                onSuccess: refreshAsync,
              });
            }}
            mode={mode}
            //  checked={!!checkedValue?.find((v) => v.id === item.id && v.type === item.type)}
            checked={item.id ? checkedValue?.includes(item.id) : false}
            onChecked={(payload, checkType) => {
              onCheckedValueChange?.(
                produce(checkedValue || [], (draft) => {
                  if (!item.id) return;
                  const idx = draft?.findIndex((nextItem) => nextItem === item.id);
                  if (idx !== -1) {
                    draft?.splice(idx, 1);
                  } else {
                    draft.push(item.id);
                  }
                }),
                checkType,
              );
            }}
          >
            {View ? <View record={item} /> : `未实现${item.type}`}
          </MaterialViewWrapper>
        );
      })}
    </div>
  );
}

export default MaterialList;
