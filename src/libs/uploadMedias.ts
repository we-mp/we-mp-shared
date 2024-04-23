import services from '@/services';

function convertContentType(type?: string) {
  return type === 'mpeg' ? 'mp3' : type;
}

export default async function uploadMedias({ links, type }: { links: string[]; type: 'video' | 'audio' }) {
  const filenames: string[] = [];

  const blobs = await Promise.all(links.map((lk) => fetch(lk))).then(async (res) => {
    const blobsPromises: Array<Promise<Blob>> = [];
    res.forEach((r) => {
      filenames.push(`${+new Date()}.${convertContentType(r.headers.get('content-type')?.split('/')[1])}`);
      blobsPromises.push(r.blob());
    });
    return await Promise.all(blobsPromises);
  });

  const uploadPromises = blobs.map((blob, i) => {
    const data = new FormData();
    data.set('type', type);
    data.set('material', blob, filenames[i]);
    return services.media.uploadFile(data);
  });
  const uploadRes = await Promise.all(uploadPromises);
  return uploadRes.map((item) => item.data.link);
}
