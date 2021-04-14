import { IAddPushPlanBody } from '@/models/Plan';
import validateMessageList from '@/subtree/shared/src/libs/validateMessageList';
import { Message } from '@cool/cool-ui';

export default (postState: IAddPushPlanBody, callback?: () => void) => {
  const { name, targetOfficialAccountIds, message } = postState;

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

  const validatorResultList = validateMessageList([message]);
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
