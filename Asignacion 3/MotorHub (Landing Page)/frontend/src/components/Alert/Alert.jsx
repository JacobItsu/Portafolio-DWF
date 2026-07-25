import './Alert.css';

export default function Alert({ message, type = 'error', onClose }) {
  if (!message) return null;

  return (
    <div className={`alert alert-${type}`}>
      <span className="alert-icon">{type === 'error' ? '\u2716' : '\u2714'}</span>
      <span className="alert-message">{message}</span>
      {onClose && (
        <button className="alert-close" onClick={onClose}>
          &times;
        </button>
      )}
    </div>
  );
}
