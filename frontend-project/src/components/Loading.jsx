const Loading = ({ size = 'md', text = 'Loading...' }) => {
  const sizes = {
    sm: 'spinner-sm',
    md: 'spinner-md',
    lg: 'spinner-lg',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      <div className={`spinner ${sizes[size]}`}></div>
      {text && <p className="text-slate-600 font-medium">{text}</p>}
    </div>
  );
};

export default Loading;
