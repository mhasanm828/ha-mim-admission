const ICON_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const FACILITIES = [
  {
    label: 'অভিজ্ঞ শিক্ষক',
    svg: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
      </svg>
    ),
  },
  {
    label: 'মাল্টিমিডিয়া ক্লাসরুম',
    svg: (
      <svg {...ICON_PROPS}>
        <rect x="2" y="4" width="20" height="13" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    label: 'কম্পিউটার ল্যাব',
    svg: (
      <svg {...ICON_PROPS}>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M2 20h20" />
      </svg>
    ),
  },
  {
    label: 'বিজ্ঞান ল্যাব',
    svg: (
      <svg {...ICON_PROPS}>
        <path d="M9 3h6M10 3v6.5L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9.5V3" />
        <path d="M7.5 15h9" />
      </svg>
    ),
  },
  {
    label: 'লাইব্রেরি ও আইসিটি ল্যাব',
    svg: (
      <svg {...ICON_PROPS}>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z" />
        <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
      </svg>
    ),
  },
  {
    label: 'ইংলিশ ল্যাংগুয়েজ ক্লাব',
    svg: (
      <svg {...ICON_PROPS}>
        <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z" />
      </svg>
    ),
  },
  {
    label: 'আবাসিক সুবিধা',
    svg: (
      <svg {...ICON_PROPS}>
        <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" />
        <path d="M3 18h18v2H3zM6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" />
      </svg>
    ),
  },
  {
    label: 'নিয়মিত অভিভাবক সভা',
    svg: (
      <svg {...ICON_PROPS}>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M16 15.2c2.6.3 4.7 1.8 5.5 4.8" />
      </svg>
    ),
  },
];

export default function Facilities() {
  return (
    <ul className="facilities">
      {FACILITIES.map((f) => (
        <li key={f.label}>
          {f.svg}
          <span>{f.label}</span>
        </li>
      ))}
    </ul>
  );
}
