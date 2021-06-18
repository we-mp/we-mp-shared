import axios from 'axios';
import tokenHelper from '@/libs/token';

const request = axios.create({
  params: {
    // token: '098f6bcd4621d373cade4e832627b4f6',
  },
});

request.interceptors.request.use((draft) => {
  // STEP: 获取token
  draft.headers = {
    ...draft.headers,
    Authorization: draft.headers.Authorization ?? `Bearer ${tokenHelper.token}`,
  };
  return draft;
});

export default request;
