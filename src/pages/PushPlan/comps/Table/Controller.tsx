import React from 'react';
import { Balloon, Button, Dialog, Divider, Icon, Menu } from '@cool/cool-ui';
import PushPlanModel, { EPushPlanStatus, IPushPlanItem } from '@/subtree/shared/src/models/PushPlanNew';
import { usePersistFn } from 'cool-hooks';
import { useHistory } from 'ice';
import useDevice from '@/subtree/shared/src/hooks/useDevice';

const TODAY_DATE = +new Date();

const PushPlanTableController = ({
  item,
  handlePause,
  handleDelete,
  handleEdit,
}: {
  item: IPushPlanItem;
  handlePause: () => void;
  handleDelete: () => void;
  handleEdit: () => void;
}) => {
  const history = useHistory();
  const { status, pushSchedule, id } = item; // NOTICE: 不是nextPushTime是因为暂停后的计划没有下次推送时间
  const pushTime = pushSchedule.type === 'once' || pushSchedule.type === 'immediately' ? item.pushTime : TODAY_DATE * 2; // 如果是单次任务根据推送时间进行判断
  const pauseInfo = PushPlanModel.getPlanPauseInfo({ status, pushTime });
  const editInfo = PushPlanModel.getPlanEditInfo({ status });
  const { device } = useDevice();

  const handlePreEdit = usePersistFn(({ title, content }: { title: string; content: string }) => {
    if (!title && !content) {
      handleEdit();
      return;
    }
    Dialog.confirm({
      title,
      content,
      onOk: () => {
        handleEdit();
      },
    });
  });

  return (
    <div style={{ display: 'flex', flexWrap: 'nowrap', alignItems: 'center' }}>
      <Balloon.Tooltip
        className="next-tooltip-black"
        align="t"
        trigger={
          <Button
            type="primary"
            style={{ fontWeight: 'normal' }}
            disabled={pauseInfo.disabled}
            onClick={() => {
              if (pauseInfo.disabled) return;
              handlePause();
            }}
            text
          >
            {status === EPushPlanStatus.PAUSE ? '开启' : '暂停'}
          </Button>
        }
      >
        {pauseInfo.message}
      </Balloon.Tooltip>

      <Divider direction="ver" />

      <Balloon.Tooltip
        className="next-tooltip-black"
        align="t"
        trigger={
          <Button
            type="primary"
            style={{ fontWeight: 'normal' }}
            disabled={editInfo.disabled}
            text
            onClick={() => {
              handlePreEdit({
                title: editInfo.title,
                content: editInfo.content,
              });
            }}
          >
            编辑
          </Button>
        }
      >
        {editInfo.message}
      </Balloon.Tooltip>

      <Divider direction="ver" />

      <Balloon.Tooltip
        className="next-tooltip-black"
        align="t"
        trigger={
          <Button
            type="primary"
            style={{ fontWeight: 'normal' }}
            text
            onClick={() => {
              history.push(`/plan/create?copy_id=${id}`);
            }}
          >
            复制
          </Button>
        }
      >
        复制计划
      </Balloon.Tooltip>

      <Divider direction="ver" />

      <Balloon
        triggerType={device === 'phone' ? 'click' : 'hover'}
        closable={false}
        align="bl"
        trigger={
          <Button type="primary" style={{ fontWeight: 'normal' }} text>
            <Icon
              type="ellipsis"
              style={{
                transform: 'rotate(90deg)',
              }}
            />
          </Button>
        }
        popupStyle={{
          padding: 0,
          boxShadow: 'none',
        }}
        autoFocus={false}
      >
        <Menu style={{ border: 'none', padding: '4px 0' }}>
          <Menu.Item style={{ color: '#ff3000' }} onClick={handleDelete}>
            删除
          </Menu.Item>
        </Menu>
      </Balloon>
    </div>
  );
};

export default PushPlanTableController;
