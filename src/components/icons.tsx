import { Rocket, Code, Shapes, Box, Layout, ListVideo } from 'lucide-react';

const ModuleIcon = ({ icon: Icon, className, ...props }: { icon: React.ElementType, className?: string }) => (
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white">
        <Icon className="h-6 w-6" />
    </div>
);

export const Icons = {
  logo: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.8 6.9a.5.5 0 0 0-.5-.5H6.2a.5.5 0 0 0-.5.5v10.2a.5.5 0 0 0 .5.5h8.1a.5.5 0 0 0 .5-.5V6.9z" />
      <path d="M14.8 6.9c0-.2-.1-.4-.3-.5l-4-2.4a.5.5 0 0 0-.5 0l-4 2.4c-.2.1-.3.3-.3.5" />
      <path d="M10.8 17.1v-3.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v3.5" />
      <path d="m21.7 10.2-4-2.4a.5.5 0 0 0-.5 0l-4 2.4c-.2.1-.3.3-.3.5v5.1c0 .2.1.4.3.5l4 2.4a.5.5 0 0 0 .5 0l4-2.4a.5.5 0 0 0 .3-.5v-5.1c0-.2-.1-.4-.3-.5Z" />
    </svg>
  ),
  react: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -10.23174 23 20.46348" {...props}>
      <circle cx="0" cy="0" r="2.05" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  ),
  python: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M13.2 13.1c.3.2.6.3.9.3s.6-.1.9-.3.5-.4.6-.7.1-.6 0-1-.3-.6-.6-.7-.6-.2-1-.2h-1.2v2.6h.4zm-1.2-4.1c.3 0 .6 0 .9-.1s.6-.2.8-.4.4-.4.6-.7.2-.6.2-1-.1-.7-.3-1-.4-.5-.7-.6-.6-.2-1-.2h-3v5.1h2.7v.1zm.4 6.7c-.3-.2-.6-.3-.9-.3s-.6.1-.9.3-.5.4-.6.7-.1.6 0 1 .3.6.6.7.6.2 1 .2h1.2v-2.6h-.4zm-5.3-3.6c0-1.2.4-2.3 1.1-3.2.7-.9 1.7-1.4 2.9-1.4h3.3c1.2 0 2.3.5 3.1 1.4s1.2 2 1.2 3.2v.2c0 1.2-.4 2.3-1.2 3.2s-1.9 1.4-3.1 1.4h-.2c-.6 0-1.2.1-1.7.3s-.9.4-1.3.7-.6.7-.8 1.1-.3.8-.3 1.3v.2h-3.3c-1.2 0-2.2-.5-3-1.4s-1.2-2-1.2-3.2v-2.2zm4.3-1.5h-1.2v2.6h1.2c.3 0 .6 0 .9-.1s.6-.2.8-.4.4-.4.6-.7.2-.6.2-1-.1-.7-.3-1-.4-.5-.7-.6-.6-.2-1-.2zm.5 8.1c.3 0 .6 0 .9-.1s.6-.2.8-.4.4-.4.6-.7.2-.6.2-1-.1-.7-.3-1-.4-.5-.7-.6-.6-.2-1-.2h-1.2v5.1h1.7v-.1z"/>
    </svg>
  ),
  redux: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M13.4 2.6c-1.8-1.4-4-1.4-5.8 0" />
      <path d="M10.6 21.4c1.8 1.4 4 1.4 5.8 0" />
      <path d="M20.4 17.5c1-2.4.2-5.2-2-6.8" />
      <path d="M3.6 6.5c-1 2.4-.2 5.2 2 6.8" />
      <path d="M20.4 6.5c-1-2.4-.2-5.2-2-6.8" />
      <path d="M3.6 17.5c1-2.4.2-5.2 2-6.8" />
    </svg>
  ),
  node: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M11.333 1.2a2 2 0 0 1 1.334 0l8 4.667a2 2 0 0 1 1 1.732v9.333a2 2 0 0 1-1 1.732l-8 4.667a2 2 0 0 1-1.334 0l-8-4.667a2 2 0 0 1-1-1.732V7.6a2 2 0 0 1 1-1.732l8-4.667z" />
      <path d="M12 12 7.784 9.535" />
      <path d="M12 18V12" />
      <path d="m12 12 4.216-2.465" />
      <path d="M12 12 7.784 14.465" />
      <path d="m12 12 4.216 2.465" />
      <path d="M7.784 9.535 3.568 7.07" />
      <path d="M16.216 9.535 20.432 7.07" />
      <path d="M7.784 14.465 3.568 16.93" />
      <path d="M16.216 14.465 20.432 16.93" />
    </svg>
  ),
  express: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M17 17h-1a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1"/>
      <path d="M7 7l5 5-5 5"/>
      <path d="M12 12H7"/>
    </svg>
  ),
  nest: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21.165 8.135a2 2 0 0 0-1.033-1.033L13.033.835a2 2 0 0 0-2.066 0L3.868 7.102a2 2 0 0 0-1.033 1.033L.168 15.865a2 2 0 0 0 1.033 2.768l7.099 4.26a2 2 0 0 0 2.4 0l7.1-4.26a2 2 0 0 0 1.032-2.768Z" />
      <path d="M9 10c0-1 .5-2 1.5-2.5" />
      <path d="M15 10c0-1-.5-2-1.5-2.5" />
      <path d="M10.5 13.5c.5 1 1.5 1.5 2.5 1.5" />
    </svg>
  ),
  postgresql: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 8c0-2.21-1.79-4-4-4S8 5.79 8 8m8 0h3a2 2 0 0 1 2 2v3c0 .55-.45 1-1 1h-1a1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1h-1"/>
        <path d="M8 8H5a2 2 0 0 0-2 2v3c0 .55.45 1 1 1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1"/>
        <path d="M8 12v4a4 4 0 0 0 8 0v-4"/>
        <path d="M12 12v8"/>
    </svg>
  ),
  html: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" {...props}>
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
    </svg>
  ),
  css: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" {...props}>
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
    </svg>
  ),
  javascript: (props: React.SVGProps<SVGSVGElement>) => (
     <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="100" height="100" fill="#f0db4f"/>
      <path d="M32.33,74.33c1.43,2.2,3.63,3.8,6.5,3.8,2.5,0,4.23-1.03,4.23-2.53,0-1.8-1.2-2.3-3.3-3.33l-1.3-.6c-3.1-1.4-5.2-3.1-5.2-6.6,0-3.6,2.6-6.4,7.1-6.4,3.2,0,5.4,1,6.9,3.6l-3.3,2.1c-.8-1.4-2-2.2-3.6-2.2s-2.67.9-2.67,2.1c0,1.4,1,1.9,2.8,2.77l1.3.63c3.8,1.8,5.9,3.5,5.9,7.2,0,4.6-3.3,7.1-8.1,7.1-4.2,0-7.2-1.9-8.7-4.6Zm22.9-1.2c1.7,2.8,4.3,4.6,7.9,4.6,4.2,0,6.5-2.5,6.5-5.3,0-3.9-3-5.2-6.5-5.2h-3v-3.7h2.8c2.8,0,5.1-1.1,5.1-4.1,0-2.3-1.6-3.7-4.3-3.7-2.6,0-4.4,1.3-5.3,3.4l-3.4-2.1c1.8-3.4,5.1-5.4,9.5-5.4,5.5,0,8.8,3.2,8.8,7.9,0,3.7-2.1,6.3-5.5,7.2v.1c3.9,1,6.5,3.8,6.5,8.1,0,5.3-4,8.9-10.4,8.9-5.6,0-9.2-2.9-10.9-6.3Z" fill="#323330"/>
    </svg>
  ),
  vue: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 221" {...props}>
        <path fill="#41B883" d="M204.8,0,128,133.12,51.2,0H0L128,220.16,256,0Z"/>
        <path fill="#34495E" d="M204.8,0,128,133.12,51.2,0H102.4L128,44.032,153.6,0Z"/>
    </svg>
  ),
  gettingStarted: (props: React.ComponentProps<typeof ModuleIcon>) => <ModuleIcon icon={Rocket} {...props} />,
  formatting: (props: React.ComponentProps<typeof ModuleIcon>) => <ModuleIcon icon={Code} {...props} />,
  attributes: (props: React.ComponentProps<typeof ModuleIcon>) => <ModuleIcon icon={Shapes} {...props} />,
  elements: (props: React.ComponentProps<typeof ModuleIcon>) => <ModuleIcon icon={Box} {...props} />,
  layout: (props: React.ComponentProps<typeof ModuleIcon>) => <ModuleIcon icon={Layout} {...props} />,
  multimedia: (props: React.ComponentProps<typeof ModuleIcon>) => <ModuleIcon icon={ListVideo} {...props} />,
};
