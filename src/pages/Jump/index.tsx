import { useHistory } from 'ice';
import { event } from '@ice/stark-data';
import React, { useEffect } from 'react';

function Jump() {
  const history = useHistory();

  useEffect(() => {
    event.emit('appHistory', history.location.state.payload);
  }, []);

  return <div>Jump</div>;
}

export default Jump;
