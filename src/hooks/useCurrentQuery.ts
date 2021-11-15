import { usePersistFn } from 'cool-hooks';
import { useHistory } from 'ice';
import { parse } from 'query-string';

const parseConfig = {
  skipNull: true,
  skipEmptyString: true,
  parseNumbers: false,
  parseBooleans: false,
};

export default () => {
  const history = useHistory();

  const getCurrentQuery = usePersistFn(() => {
    return parse(history.location.search, parseConfig);
  });

  return {
    getCurrentQuery,
  };
};
