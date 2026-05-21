const Card = ({ children, className = '', elevated = false }) => {
  return (
    <div className={`${elevated ? 'card-elevated' : 'card'} p-6 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
