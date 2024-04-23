import services from '@/services';

export default async function uploadMedias({ links, type }: { links: string[]; type: 'video' | 'audio' }) {
  const filenames: string[] = [];

  const blobs = await Promise.all(links.map((lk) => fetch(lk))).then(async (res) => {
    const blobsPromises: Array<Promise<Blob>> = [];
    res.forEach((r) => {
      filenames.push(`${+new Date()}.${r.headers.get('content-type')?.split('/')[1]}`);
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
