import axios from 'axios';

const ctx: Worker = self as any;

async function initSyncStatus(officialId: number, token: string, baseUrl: string) {
  const res = await axios.post<IResponse<{ state: 'success' | 'start' }>>(
    `${baseUrl}/api/official_account/sync/info`,
    { id: officialId },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (res.data.data.state === 'start') {
    ctx.postMessage({
      type: 'official/sync/loading',
      data: {
        loading: true,
      },
    });

    setTimeout(() => {
      initSyncStatus(officialId, token, baseUrl);
    }, 4000);
  } else {
    ctx.postMessage({
      type: 'official/sync/loading',
      data: {
        loading: false,
      },
    });
    ctx.postMessage({
      type: 'appNotification',
      data: {
        title: '同步公众号信息成功',
      },
    });
    ctx.postMessage({
      type: 'official/sync/success',
      data: {},
    });
    ctx.close();
  }
}

ctx.addEventListener(
  'message',
  (event: {
    data: {
      type: string;
      data: {
        officialId: number;
        token: string;
        baseUrl: string;
      };
    };
  }) => {
    if (event.data.type === 'initSyncStatus') {
      initSyncStatus(event.data.data.officialId, event.data.data.token, event.data.data.baseUrl);
    }
  },
);
