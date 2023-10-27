import { IPackage } from '../interface';

export default ({
  value,
  onChange,
  dataSource,
}: {
  value: number;
  onChange: (payload: number) => void;
  dataSource?: IPackage[];
}) => {
  return (
    <div className='flex'>
      {dataSource?.map((item) => {
        const isActive = item.id === value;
        return (
          <div
            key={item.id}
            className={` rounded-md w-36  text-gray-700 py-2.5 px-4 bg-gradient-to-br relative mr-4 cursor-pointer before:content-[''] before:absolute before:w-full before:h-full before:top-0 before:left-0 before:rounded-md ${
              isActive
                ? 'before:border-2 before:border-indigo-500 from-indigo-50 to-indigo-50/20 '
                : 'before:border before:border-gray-200  '
            }`}
            onClick={() => {
              onChange(item.id);
            }}
          >
            <b className=''>{item.name}</b>
            <span className='flex items-baseline mt-0.5 mb-1'>
              ￥<b className='text-2xl relative top-0.5 mr-1 ml-0.5 '>{item.price}</b>
              /个
            </span>
            {/*               <span className='mt-1 block opacity-70'>{item.desc}</span> */}
            {item.tip && (
              <span className=' absolute right-0 top-0 rounded-tr rounded-bl-md pb-0.5 bg-indigo-500 text-white px-1 origin-right-top scale-90'>
                {item.tip}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
