import axios from 'axios';

const request = axios.create({
  params: {
    token: '098f6bcd4621d373cade4e832627b4f6',
  },
});

// request.interceptors.request.use(async (config) => {
//   console.log(config);
//   return config;
// });
export default request;
