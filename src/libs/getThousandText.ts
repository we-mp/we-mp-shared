export default (number: number) => {
  return String(number).replace(new RegExp('(\\d)(?=(\\d{3})+$)', 'ig'), '$1,');
};
