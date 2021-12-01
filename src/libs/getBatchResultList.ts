import { IBatchResultPopInfoItem } from '../components/BatchResultPop';
import { IPlanBatchResultItem } from '../models/Plan';

export default function getBatchResultList(list: IPlanBatchResultItem[], typeText: string) {
  const result: IBatchResultPopInfoItem[] = [];
  list.forEach((item) => {
    const resultItem: IBatchResultPopInfoItem = {
      id: item.id,
      name: item.name,
      status: 'success',
      title: `${typeText}成功`,
      desc: '',
    };
    if (item.error) {
      resultItem.status = 'fail';
      resultItem.title = `${typeText}失败`;
      resultItem.desc = item.error;
    }
    result.push(resultItem);
  });

  return result;
}
