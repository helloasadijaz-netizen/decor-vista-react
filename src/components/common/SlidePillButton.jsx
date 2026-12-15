import { Link } from 'react-router-dom';

const DIAGONAL_ARROW_SVG = (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10.3333 7.66656L1 16.9999"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.7214 1.11026L12.0657 1.26077C9.3832 1.50464 8.04194 1.62657 7.7263 2.49838C7.41066 3.3702 8.36298 4.32252 10.2676 6.22716L11.7728 7.73233C13.6774 9.63698 14.6298 10.5893 15.5016 10.2737C16.3734 9.95802 16.4953 8.61676 16.7392 5.93425L16.8897 4.27857C17.0365 2.66342 17.11 1.85585 16.627 1.37293C16.1441 0.890009 15.3365 0.963424 13.7214 1.11026Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function SlidePillButton({
  label,
  to,
  href = '#cta',
  baseClass = 'secondary-button',
  variant = 'dark',
  showArrow = true,
  className = '',
  onClick,
  ...rest
}) {
  const variantClass =
    variant === 'white'
      ? 'dv-slide-pill--white w-variant-f766f953-e7c6-648c-a8e3-7190da95e61c'
      : variant === 'text-only'
        ? 'dv-slide-pill--text-only'
        : 'dv-slide-pill--dark';

  const classes = `${baseClass} dv-slide-pill ${variantClass} ${className} w-inline-block`.trim();

  const innerContent = (
    <span className="dv-slide-pill__viewport">
      <span className="dv-slide-pill__row dv-slide-pill__row--top">
        <span className="dv-slide-pill__label">{label}</span>
        {showArrow && (
          <span className="dv-slide-pill__arrow dv-slide-pill__arrow--diagonal" aria-hidden="true">
            {DIAGONAL_ARROW_SVG}
          </span>
        )}
      </span>
      <span className="dv-slide-pill__row dv-slide-pill__row--bottom" aria-hidden="true">
        <span className="dv-slide-pill__label">{label}</span>
        {showArrow && (
          <span className="dv-slide-pill__arrow dv-slide-pill__arrow--right">
            {DIAGONAL_ARROW_SVG}
          </span>
        )}
      </span>
    </span>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {innerContent}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} onClick={onClick} {...rest}>
      {innerContent}
    </a>
  );
}
