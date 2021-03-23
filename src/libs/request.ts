import axios from 'axios';
import tokenHelper from '@/libs/token';

const request = axios.create();

request.interceptors.request.use((draft) => {
  // STEP: 获取token
  draft.headers = {
    ...draft.headers,
    Authorization: `Bearer ${tokenHelper.token}`,
  };
  return draft;
});

export default request;
