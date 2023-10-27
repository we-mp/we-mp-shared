export default function Bill({
  dataSource,
}: {
  dataSource: Array<{ label: string; value: string }>;
}) {
  return (
    <div className='mt-2.5'>
      <ul>
        {dataSource?.map((item) => {
          return (
            <li
              key={item.label}
              className={`flex items-center justify-between py-2 ${
                item.label === '总计'
                  ? 'font-bold text-gray-700 border-t border-gray-100 text-sm'
                  : 'text-gray-500/80 text-xs'
              }`}
            >
              <span className='scale-90 origin-left'>{item.label}</span>
              <span className='text-right scale-90 origin-right'>{item.value}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
