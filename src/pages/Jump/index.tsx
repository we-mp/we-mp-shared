import { useHistory } from 'ice';
import { event } from '@ice/stark-data';
import React, { useEffect } from 'react';

function Jump() {
  const history = useHistory();

  useEffect(() => {
    if (!history.location.state || !history.location.state.payload) {
      history.go(-2);

      return;
    }
    setTimeout(() => {
      event.emit('appHistory', history.location.state.payload);
    }, 0);
  }, [history]);

  return <div>...</div>;
}

export default Jump;
