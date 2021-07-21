export default (number: number | string) => {
  const value = typeof number === "string" ? number : String(number);
  const [integer, decimal] = value.split(".");

  return `${integer.replace(new RegExp("(\\d)(?=(\\d{3})+$)", "ig"), "$1,")}${
    decimal ? `.${decimal}` : ""
  }`;
};
