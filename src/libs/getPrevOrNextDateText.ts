const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR = MINUTE * 60;
const DAY = HOUR * 24;
const MONTH = DAY * 30;
const YEAR = MONTH * 12;

export default (dateTimeStamp: number) => {
  const now = new Date().getTime();
  let text = '';
  let diffValue = now - dateTimeStamp;
  const isPrev = diffValue > 0;
  const suffix = isPrev ? '前' : '后';

  diffValue = Math.abs(diffValue);

  const yearC = diffValue / YEAR;
  const monthC = diffValue / MONTH;
  const weekC = diffValue / (7 * DAY);
  const dayC = diffValue / DAY;
  const hourC = diffValue / HOUR;
  const minC = diffValue / MINUTE;
  const secC = diffValue / SECOND;
  if (yearC >= 1) {
    text = `${parseInt(String(yearC), 10)}年${suffix}`;
  } else if (monthC >= 1) {
    text = `${parseInt(String(monthC), 10)}个月${suffix}`;
  } else if (weekC >= 1) {
    text = `${parseInt(String(weekC), 10)}周${suffix}`;
  } else if (dayC >= 1) {
    text = `${parseInt(String(dayC), 10)}天${suffix}`;
  } else if (hourC >= 1) {
    text = `${parseInt(String(hourC), 10)}个小时${suffix}`;
  } else if (minC >= 1) {
    text = `${parseInt(String(minC), 10)}分钟${suffix}`;
  } else if (secC >= 1) {
    text = `${parseInt(String(secC), 10)}秒${suffix}`;
  } else {
    text = isPrev ? '刚刚' : '马上';
  }

  return {
    isPrev,
    text,
  };
};
