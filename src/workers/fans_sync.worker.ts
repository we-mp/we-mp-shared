import axios from 'axios';

const ctx: Worker = self as any;

async function initSyncStatus(officialId: number, token: string, baseUrl: string, showSuccessNotice: boolean) {
  const res = await axios.get<IResponse<{ state: 'success' | 'start' | 'waiting' }>>(`${baseUrl}/api/fans/sync_state`, {
    params: {
      officialId,
    },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.data.data.state === 'start' || res.data.data.state === 'waiting') {
    ctx.postMessage({
      type: 'fans/list/loading',
      data: {
        loading: true,
      },
    });

    setTimeout(() => {
      initSyncStatus(officialId, token, baseUrl, showSuccessNotice);
    }, 4000);
  } else {
    ctx.postMessage({
      type: 'fans/list/loading',
      data: {
        loading: false,
      },
    });
    if (showSuccessNotice) {
      ctx.postMessage({
        type: 'appNotification',
        data: {
          title: '同步粉丝成功',
        },
      });
    }
    ctx.postMessage({
      type: 'fans/list/sync/success',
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
        showSuccessNotice?: boolean;
      };
    };
  }) => {
    if (event.data.type === 'initSyncStatus') {
      initSyncStatus(
        event.data.data.officialId,
        event.data.data.token,
        event.data.data.baseUrl,
        event.data.data.showSuccessNotice ?? true,
      );
    }
  },
);
