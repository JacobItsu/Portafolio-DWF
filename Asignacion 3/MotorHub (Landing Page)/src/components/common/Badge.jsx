import './Badge.css';

const Badge = ({ text, variant = 'info', className = '' }) => {
  return (
    <span className={`badge badge--${variant} ${className}`.trim()}>
      {text}
    </span>
  );
};

export default Badge;
