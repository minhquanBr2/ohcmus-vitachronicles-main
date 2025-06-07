'use client';
import './styles.sass';

export function SearchFieldButton({
  children,
  style,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`search-field-button  ${className || ''} 
      `}
      style={style}
    >
      {children}
    </button>
  );
}
