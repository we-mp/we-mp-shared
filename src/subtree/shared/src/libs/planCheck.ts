import { IAddPushPlanBody } from '@/subtree/shared/src/models/PushPlan';
import validateMessageList from '@/subtree/shared/src/libs/validateMessageList';
import { Message } from '@cool/cool-ui';

export default (postState: IAddPushPlanBody, callback?: () => void) => {
  const { name, targetOfficialAccountIds, messageList, targetType, targetFilters, pushSchedule } = postState;

  // STEP: 验证
  if (!targetOfficialAccountIds.length) {
    Message.warning({
      title: '请选择要推送的公众号',
      className: 'message-filled',
    });
    return;
  }

  if (!name) {
    Message.warning({
      title: '请填写方案计划名称',
      className: 'message-filled',
    });
    return;
  }

  if (messageList.length <= 0) {
    Message.warning({
      title: '请至少设置一条推送内容',
      className: 'message-filled',
    });
    return;
  }

  if (targetType === 'particular' && targetFilters.length <= 0) {
    Message.warning({
      title: '请设置推送人群筛选条件',
      className: 'message-filled',
    });
    return;
  }

  if (pushSchedule.type === 'week' && (!pushSchedule.weekList || pushSchedule.weekList.length <= 0)) {
    Message.warning({
      title: '请设置每周推送时间',
      className: 'message-filled',
    });
    return;
  }

  const validatorResultList = validateMessageList(messageList);
  const idx = validatorResultList.map((item) => item.pass).indexOf(false);
  if (idx < 0) {
    callback && callback();
    return;
  }
  Message.warning({
    title: validatorResultList[idx].message,
    className: 'message-filled',
  });
};
