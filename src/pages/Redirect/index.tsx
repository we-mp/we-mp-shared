import { useMount } from 'cool-hooks';
import React from 'react';

function Redirect() {
  useMount(() => {
    window.location.replace('https://mp.cpshelp.cn');
  });

  return <div>Redirect</div>;
}

export default Redirect;
