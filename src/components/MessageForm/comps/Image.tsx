import Img from '@icedesign/img';
import { Icon } from '@cool/cool-ui';
import React, { PropsWithChildren } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { Balloon, Button, Checkbox } from '@alifd/next';
import styles from './Article/index.module.scss';

type IMessageItem = Wechat.Message.IMessageImageItem;

export default ({
  item,
  isMultiple,
  isPreview,
  onChooseImage,
  onDeleteImage,
}: PropsWithChildren<{
  item: IMessageItem;
  isPreview: boolean;
  isMultiple: boolean;
  onChooseImage: (isMultiple: boolean) => void;
  onDeleteImage: (itemIdx: number) => void;
}>) => {
  if (!isMultiple) {
    return (
      <>
        {item.data.images.length > 0 && item.data.images[0].imageUrl && (
          <div
            style={{
              background: '#f7f8f9',
              margin: '10px 0',
              width: '100%',
              height: '200px',
              textAlign: 'center',
              overflow: 'hidden',
            }}
          >
            <Img height={200} src={item.data.images[0].imageUrl} type="contain" />
          </div>
        )}

        <Button
          style={{
            display: isPreview ? 'none' : 'block',
          }}
          onClick={() => onChooseImage(false)}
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
              <Img width={132} height={132} enableAliCDNSuffix src={imageItem.imageUrl} type="cover" />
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
          onClick={() => onChooseImage(true)}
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
