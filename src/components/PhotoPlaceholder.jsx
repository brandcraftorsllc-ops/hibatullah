import Icon from './Icon.jsx';

export default function PhotoPlaceholder({ variant = 'home', className = '', style }) {
  return (
    <span
      className={`photo-placeholder photo-placeholder--${variant} ${className}`}
      style={style}
      role="img"
      aria-label="A genuine photo of Hibatullah Orphanage will appear here when available."
    >
      <span className="photo-placeholder__arch" aria-hidden="true">
        <Icon name="camera" className="photo-placeholder__icon" />
      </span>
    </span>
  );
}
