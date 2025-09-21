export default function Frame({ children, className = '' }) {
  return (
    <div className={`card animate-fade-in ${className}`}>
      {children}
    </div>
  );
}