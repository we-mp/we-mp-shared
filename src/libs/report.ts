import * as Sentry from '@sentry/browser';

const isDev = process.env.NODE_ENV === 'development';

if (!isDev) {
  Sentry.init({
    dsn: 'https://aa88bba1d4fe4cbcab6e369f2f3a959c@sentry.airdropin.com/17',
  });
}

class Report {
  user_id: number;

  setUserId(id: number) {
    this.user_id = id;
  }

  send(err: any) {
    let message = '';
    if (err.isAxiosError && err.response) {
      const { data } = err.response;
      message = data?.message ?? data;
    } else {
      message = err.message;
    }

    // CONDI: 开发环境暂不上报
    if (isDev) return;

    Sentry.captureEvent({
      message,
      user: {
        id: String(this.user_id),
      },
      extra: {
        request: err.request,
        response: err.response,
      },
    });
  }
}

export default new Report();
