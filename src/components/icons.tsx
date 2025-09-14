export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M12 2L2 22h20L12 2z" fill="hsl(var(--accent))" opacity="0.2" />
    <path d="M12 2l-2 4h4l-2-4z" />
    <path d="M12 2l-6 12h12L12 2z" />
    <path d="M3.5 15.5L12 2l8.5 13.5" />
    <circle cx="12" cy="9" r="2" fill="hsl(var(--background))" />
  </svg>
);
