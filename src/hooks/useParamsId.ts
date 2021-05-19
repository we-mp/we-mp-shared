import { useParams } from 'ice';
import { useMemo } from 'react';

export default () => {
  const params = useParams<{
    id: string;
  }>();

  const id = useMemo(() => Number(params.id ?? -1), [params.id]);

  return [id];
};
