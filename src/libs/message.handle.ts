import { Wechat } from 'wechat-mp-specs/typings/message';

export const multipleImage = (list: Wechat.Message.IMessageItem[]) =>
  list.map((item) => {
    if (item.msgType !== 'image') return item;

    const tempImages = (
      item.data.images ? JSON.parse(JSON.stringify(item.data.images)) : []
    ) as Wechat.Message.IMessageImageItem['data']['images'];

    if (item.data.imageUrl) {
      tempImages.unshift({
        imageUrl: item.data.imageUrl,
        mediaId: item.data.mediaId,
        type: item.data.type,
      });
    }

    return {
      ...item,
      data: {
        ...item.data,
        images: tempImages,
        imageUrl: '',
        mediaId: 0,
      },
    };
  });
