import { PropsWithChildren } from 'react';

const Article = ({
  children,
  title,
  className,
}: PropsWithChildren<{ title: string; className?: string }>) => {
  return (
    <article className={`px-6 py-3 flex items-center ${className}`}>
      <header className='w-20'>
        <b className='text-gray-700 text-sm'>{title}</b>
      </header>
      <div>{children}</div>
    </article>
  );
};

export default Article;
