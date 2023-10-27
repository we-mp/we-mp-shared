export default function RadioPackage({
  value,
  onChange,
  dataSource,
}: {
  value?: number;
  onChange?: (payload: number) => void;
  dataSource?: Array<{ label: string; value: number; tip?: string }>;
}) {
  return (
    <>
      {dataSource?.map((item) => {
        return (
          <div
            key={item.value}
            className={` rounded w-20 text-center  pt-1.5 pb-1 px-4  relative ${
              // eslint-disable-next-line no-constant-condition
              true
                ? 'border border-indigo-500 text-indigo-700'
                : 'border border-gray-200 text-gray-700'
            }`}
          >
            <b className=''>{item.label}</b>
            <span className=' absolute -right-[1px] -top-2.5 rounded-tr-lg rounded-tl-sm rounded-br-sm rounded-bl-lg pb-0.5 bg-gradient-to-br from-orange-500 to-orange-400 text-white px-1 origin-right-top scale-75'>
              {item.tip}
            </span>
          </div>
        );
      })}
    </>
  );
}
