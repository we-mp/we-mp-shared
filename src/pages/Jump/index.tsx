import { useHistory } from 'ice';
import queryString from 'querystring';
import React, { useEffect } from 'react';
import { event } from '@ice/stark-data';

function Jump() {
  const history = useHistory();

  useEffect(() => {
    event.emit('appHistory', JSON.parse(queryString.parse(history.location.search.replace('?', '')).payload as string));
  }, []);

  return <div>Jump</div>;
}

export default Jump;
