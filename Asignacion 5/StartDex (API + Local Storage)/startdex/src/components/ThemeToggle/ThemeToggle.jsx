import { useTheme } from '../../hooks/useTheme';
import './ThemeToggle.css';

function ThemeToggle() {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <button
      className={`theme-toggle ${isDark ? 'dark' : 'light'}`}
      onClick={toggleTheme}
      aria-label={`Cambiar a modo ${isDark ? 'claro' : 'oscuro'}`}
      title={isDark ? 'Modo Claro (Solgaleo)' : 'Modo Oscuro (Lunala)'}
    >
      {isDark ? (
        <svg className="theme-icon-svg" viewBox="0 0 100 100" width="26" height="26">
          <defs>
            <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff7aa"/>
              <stop offset="40%" stopColor="#ffde00"/>
              <stop offset="100%" stopColor="#ff8c00"/>
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="22" fill="url(#sunGlow)" stroke="#ffa500" strokeWidth="2"/>
          {[0,45,90,135,180,225,270,315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 50 + 28 * Math.cos(rad);
            const y1 = 50 + 28 * Math.sin(rad);
            const x2 = 50 + 40 * Math.cos(rad);
            const y2 = 50 + 40 * Math.sin(rad);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffde00" strokeWidth="3" strokeLinecap="round"/>;
          })}
          <circle cx="43" cy="47" r="3" fill="#a0522d"/>
          <circle cx="57" cy="47" r="3" fill="#a0522d"/>
          <path d="M 42 58 Q 50 64 58 58" stroke="#a0522d" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          {[20,30,70,80].map((x, i) => (
            <circle key={`speck${i}`} cx={x} cy={48 + (i % 2) * 6} r="1.5" fill="#ffa500" opacity="0.6"/>
          ))}
        </svg>
      ) : (
        <svg className="theme-icon-svg" viewBox="0 0 100 100" width="26" height="26">
          <defs>
            <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e0e0ff"/>
              <stop offset="50%" stopColor="#9090c0"/>
              <stop offset="100%" stopColor="#404080"/>
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="24" fill="url(#moonGlow)" stroke="#6060a0" strokeWidth="2"/>
          <path d="M 50 26 Q 30 30 28 50 Q 26 70 50 74 Q 40 60 42 50 Q 44 38 50 26Z" fill="#c0c0e8" opacity="0.5"/>
          <circle cx="42" cy="45" r="2.5" fill="#2a2a50"/>
          <circle cx="56" cy="43" r="2.5" fill="#2a2a50"/>
          <path d="M 44 56 Q 50 60 56 56" stroke="#2a2a50" strokeWidth="2" fill="none" strokeLinecap="round"/>
          {[18,22,78,82].map((x, i) => (
            <circle key={`star${i}`} cx={x} cy={20 + (i * 18) % 60} r="1.2" fill="#c0c0ff" opacity="0.7"/>
          ))}
          {[15,85].map((x, i) => (
            <path key={`ray${i}`} d={`M ${x} ${10 + i * 70} l -2 -4 l 4 0 z`} fill="#9090c0" opacity="0.5"/>
          ))}
        </svg>
      )}
    </button>
  );
}

export default ThemeToggle;
