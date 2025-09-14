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
    <path d="M21.3,12.2a10,10,0,1,1-3.6-3.6" />
    <path d="M12,2a10,10,0,0,0,0,20" />
    <path d="m12 12 4 4" />
    <path d="M12,2v10h10" />
  </svg>
);
