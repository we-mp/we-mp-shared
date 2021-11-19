import FormDialog from '@/subtree/shared/src/components/FormDialog';
import { createComponentApi } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren } from 'react';
import styles from './index.module.scss';
import { Balloon, Button, Grid, Icon } from '@cool/cool-ui';

const { Row, Col } = Grid;

export interface IBatchResultPopInfoItem {
  id: number;
  name: string;
  status: 'success' | 'fail';
  title: string;
  desc: string;
}

interface IProps {
  title?: string;
  desc?: string;
  list: IBatchResultPopInfoItem[];
  onClose?: () => void;
  onOk?: () => void;
}

function BatchResultPop({ title = '批量操作结果', desc = '', list = [], onClose, onOk }: IProps) {
  return (
    <FormDialog
      title={title}
      desc={desc}
      cancelProps={{ style: { display: 'none' } }}
      okProps={{
        onClick: () => {
          onOk?.();
          onClose?.();
        },
      }}
    >
      <div className={styles.Container}>
        {list.map((item) => {
          return (
            <Row key={item.id} align="center" gutter={12} style={{ margin: '4px 0' }}>
              <Col span={4}>{item.id}</Col>
              <Col>{item.name}</Col>
              <Col>
                {item.status === 'success' && (
                  <Button text type="primary">
                    <Icon type="select" />
                    {item.title}
                  </Button>
                )}
                {item.status === 'fail' && (
                  <Balloon.Tooltip
                    className="next-tooltip-black"
                    align="t"
                    trigger={
                      <Button text warning className={styles.FailBox}>
                        <Icon type="prompt" />
                        {item.title}
                      </Button>
                    }
                  >
                    {item.desc}
                  </Balloon.Tooltip>
                )}
              </Col>
            </Row>
          );
        })}
      </div>
    </FormDialog>
  );
}

const BatchResultPopRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>((props, ref) => {
  return <BatchResultPop {...props} />;
});

export const BatchResultPopApi = createComponentApi(BatchResultPopRef);

export default BatchResultPop;
