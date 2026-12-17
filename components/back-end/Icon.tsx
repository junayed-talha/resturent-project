
// type IconProps = {
//   name: string;
//   size?: number;
// };

// const icons: Record<string, React.ReactNode> = {
//   dashboard: <>
//     <rect x="3" y="3" width="7" height="9" rx="1" />
//     <rect x="14" y="3" width="7" height="5" rx="1" />
//     <rect x="14" y="12" width="7" height="9" rx="1" />
//     <rect x="3" y="16" width="7" height="5" rx="1" />
//   </>,

//   theme: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />,

//   menu: <path d="M4 6h16M4 12h16M4 18h16" />,

//   home: <>
//     <path d="m3 11 9-8 9 8" />
//     <path d="M5 10v10h14V10" />
//   </>,

//   user: <>
//     <circle cx="12" cy="8" r="4" />
//     <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
//   </>,

//   skills: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,

//   projects: <path d="M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z" />,

//   services: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7V21h3.3l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z" />,

//   contact: <>
//     <rect x="3" y="5" width="18" height="14" rx="2" />
//     <path d="m3 7 9 6 9-6" />
//   </>,

//   footer: <>
//     <rect x="3" y="3" width="18" height="18" rx="2" />
//     <path d="M3 15h18" />
//   </>,

//   link: <path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />,

//   save: <>
//     <path d="M5 3h11l3 3v15H5V3Z" />
//     <path d="M8 3v6h8V3M8 21v-7h8v7" />
//   </>,

//   arrow: <path d="M5 12h14m0 0-6-6m6 6-6 6" />,

//   plus: <path d="M12 5v14M5 12h14" />,

//   close: <path d="M6 6l12 12M18 6 6 18" />,

//   upload: <path d="M12 15V3m0 0L8 7m4-4 4 4M5 21h14" />,

//   download: <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" />,

//   reset: <>
//     <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
//     <path d="M3 3v5h5" />
//   </>,
// };

// export default function Icon({ name, size = 20 }: IconProps) {
//   return (
//     <svg
//       width={size}
//       height={size}
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       {icons[name]}
//     </svg>
//   );
// }
