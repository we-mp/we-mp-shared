/**
 * @deprecated Legacy
 * icejs@1.x 旧的获取query的方式
 */
 import { history } from 'ice';
 import { parse } from 'query-string';
 
 const parseConfig = {
   skipNull: true,
   skipEmptyString: true,
   parseNumbers: false,
   parseBooleans: false,
 };
 
 /**
  * @deprecated Legacy
  * icejs@1.x 旧的获取query的方式
  */
 const getCurrentQuery = () => {
   return parse(history.location.search, parseConfig);
 };
 
 export default getCurrentQuery;
 