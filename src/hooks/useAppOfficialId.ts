import queryString from 'querystring';
import { usePersistFn } from 'cool-hooks';
import { useEffect, useState } from 'react';
import { getBasename, appHistory } from '@ice/stark-app';

function getQuery() {
  return queryString.parse(location.search.replace('?', ''));
}

function getCurrentQueryId() {
  const getCurrentIdRes = getQuery().id as string | undefined;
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
    query.id = String(id);

    const search = queryString.stringify(query);
    appHistory.push(`${getBasename()}${search ? `?${search}` : ''}`);
  });

  return [officialId, setOfficialId] as const;
};
