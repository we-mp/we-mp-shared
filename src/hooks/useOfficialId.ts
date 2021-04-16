import { useMemo } from 'react';
import { useSearchQuery } from 'cool-hooks';

export default () => {
  const [query] = useSearchQuery({
    id: -1,
  });
  const officialId = useMemo(() => Number(query.id), [query.id]);

  return [officialId] as const;
};
