import Img from '@icedesign/img';
import { Icon } from '@cool/cool-ui';
import React, { PropsWithChildren, useContext, useState } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { Balloon, Button, Checkbox } from '@alifd/next';
import { useMemoizedFn } from 'ahooks';
import { chooseImage } from '@uni/image';
import styles from './Article/index.module.scss';
import uploadImages from '../../../libs/uploadImages';
import { messageFormStoreDispatcher } from '../store';
import MaterialChooseBtn from './Material/MaterialChooseBtn';
import MaterialSelectPop from '../../Material/SelectPop';

type IMessageItem = Wechat.Message.IMessageImageItem;

export default ({
  item,
  itemIdx,
  isMultiple,
  isPreview,
  chooseFromMaterial,
  onDeleteImage,
}: PropsWithChildren<{
  item: IMessageItem;
  itemIdx: number;
  isPreview: boolean;
  isMultiple: boolean;
  chooseFromMaterial?: boolean;
  onDeleteImage: (itemIdx: number) => void;
}>) => {
  const [isCreateMode, setIsCreateMode] = useState(item.data.images.length > 0);

  const { onPutItem } = useContext(messageFormStoreDispatcher);

  const handleImages = useMemoizedFn(() => {
    chooseImage({
      count: isMultiple ? 999 : 1,
      sourceType: ['album', 'camera'],
      success: async (res) => {
        const chooseRes = res as unknown as { files: File[] };
        if (!chooseRes.files || chooseRes.files.length <= 0) return;

        const links = await uploadImages({ links: res.tempFilePaths });

        onPutItem<IMessageItem>(itemIdx, {
          msgType: item.msgType,
          data: {
            ...item.data,
            images: isMultiple
              ? links.map((item) => ({ mediaId: 0, type: 'official', imageUrl: item }))
              : [{ mediaId: 0, type: 'official', imageUrl: links[0] }],
          },
        });
      },
    });
  });

  const handleChooseFromMaterial = useMemoizedFn(() => {
    MaterialSelectPop.show({
      defaultType: 'image',
      mode: isMultiple ? 'multiple' : 'single',
      onSubmit: (payload, records) => {
        if (!records || records?.length <= 0) return;

        onPutItem(itemIdx, {
          ...item,
          data: {
            ...item.data,
            images: records.map((item) => ({ type: 'localhost', mediaId: 0, imageUrl: item.image?.link })),
          },
        });

        setIsCreateMode(true);
      },
    });
  });

  if (chooseFromMaterial && !isCreateMode) {
    return (
      <div className="text-xs">
        <div className="flex items-center justify-center py-8">
          <div
            className="rounded-md w-16 h-16 bg-blue-100 bg-opacity-20 flex flex-col justify-center items-center cursor-pointer hover:shadow-lg text-blue-600 font-500"
            onClick={() => {
              setIsCreateMode(true);
            }}
          >
            <i className="md-add ic-outline text-blue-300 block! text-2xl -mt-1.5 " />
            创建
          </div>
          <div className="relative mx-7 h-16 border-r border-gray-100">
            <span className="absolute top-4 -left-3.5 px-2 py-2 bg-white  text-gray-300">或</span>
          </div>

          <MaterialChooseBtn onClick={handleChooseFromMaterial} />
        </div>
      </div>
    );
  }

  if (!isMultiple) {
    return (
      <>
        {item.data.images.length > 0 && item.data.images[0].imageUrl && (
          <div
            className={styles.ImageItem}
            style={{
              position: 'relative',
              background: '#f7f8f9',
              margin: '10px 0',
              width: '100%',
              height: '200px',
              textAlign: 'center',
              overflow: 'hidden',
              border: 'none',
            }}
          >
            <Img height={200} src={item.data.images[0].imageUrl} type="contain" />
            <div className={styles.ImageItemMask}>
              <Icon type="ashbin" size="xs" className={styles.ImageItemDeleteIcon} onClick={() => onDeleteImage(0)} />
            </div>
          </div>
        )}

        <Button
          style={{
            display: isPreview ? 'none' : 'block',
          }}
          onClick={handleImages}
        >
          点击选择图片
        </Button>
      </>
    );
  }

  return (
    <>
      <div className={styles.ImageList}>
        {item.data.images.map((imageItem, imageIndex) => {
          return (
            <div key={`${imageItem.mediaId}-${imageIndex}`} className={styles.ImageItem}>
              <Img width={132} height={132} src={imageItem.imageUrl} type="cover" />
              <div className={styles.ImageItemMask}>
                <Icon
                  type="ashbin"
                  size="xs"
                  className={styles.ImageItemDeleteIcon}
                  onClick={() => onDeleteImage(imageIndex)}
                />
              </div>
            </div>
          );
        })}
        <div
          style={{
            display: isPreview ? 'none' : 'flex',
          }}
          className={styles.ImageItemAdd}
          onClick={handleImages}
        >
          <Icon type="add" style={{ color: '#dcdfe6' }} />
        </div>
      </div>

      {item.data.images && item.data.images.length > 1 && (
        <div className={styles.ImageReplyType}>
          <label className={styles.ImageReplyTypeLabel}>回复方式</label>
          <Checkbox checked disabled isPreview={isPreview}>
            <span style={{ marginRight: '4px' }}>随机回复</span>
            <Balloon.Tooltip align="t" trigger={<Icon size="xs" type="prompt" />}>
              随机回复一张图片
            </Balloon.Tooltip>
          </Checkbox>
        </div>
      )}
    </>
  );
};
