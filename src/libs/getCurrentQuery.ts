import { history } from 'ice';
import { parse } from 'query-string';

const parseConfig = {
  skipNull: true,
  skipEmptyString: true,
  parseNumbers: false,
  parseBooleans: false,
};

const getCurrentQuery = () => {
  return parse(history.location.search, parseConfig);
};

export default getCurrentQuery;
