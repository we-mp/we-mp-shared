import useLoginPopup from '@/hooks/useLoginPopup';
import useReloadOfficialList from '@/hooks/useReloadOfficialList';
import useUnauthorized from '@/hooks/useUnauthorized';
import useAppHistory from '@/hooks/useAppHistory';
import useAppNotification from '@/hooks/useAppNotification';
import useAppReport from '@/hooks/useAppReport';
import useAppWorker from '@/hooks/useAppWorker';
import useNoAccessPage from './useNoAccessPage';

export const useCool = () => {
  // STEP: 主应用路由
  useAppHistory();

  // STEP: 登录
  useLoginPopup();

  // STEP: 未登录
  useUnauthorized();

  // STEP: 刷新公众号列表
  useReloadOfficialList();

  // STEP: 监听不可访问页面
  useNoAccessPage();

  // STEP: 主应用通知
  useAppNotification();

  // STEP: 主应用上报
  useAppReport();

  // STEP: 主应用worker
  useAppWorker();
};
