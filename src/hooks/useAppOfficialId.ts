import { usePersistFn } from 'cool-hooks';
import { useEffect, useState } from 'react';
import { getBasename, appHistory } from '@ice/stark-app';

function getQuery() {
  // eslint-disable-next-line @iceworks/best-practices/recommend-polyfill
  return new URLSearchParams(location.search.replace('?', ''));
}

function getCurrentQueryId() {
  const getCurrentIdRes = getQuery().get('id');
  const currentId = getCurrentIdRes ? Number(getCurrentIdRes) : -1;

  return currentId;
}

export default () => {
  const [officialId, setOfficialIdOri] = useState(getCurrentQueryId);

  useEffect(() => {
    const getCurrentIdRes = getCurrentQueryId();
    const currentId = getCurrentIdRes ? Number(getCurrentIdRes) : -1;

    setOfficialId(currentId);
  }, [location.search]);

  const setOfficialId = usePersistFn((id: number) => {
    if (id === officialId || id === -1) return;

    setOfficialIdOri(id);

    const query = getQuery();
    query.set('id', String(id));

    // eslint-disable-next-line @iceworks/best-practices/recommend-polyfill
    const search = query.toString();
    appHistory.push(`${getBasename()}${search ? `?${search}` : ''}`);
  });

  return [officialId, setOfficialId] as const;
};
