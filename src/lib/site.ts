export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const EMAIL = "madebyyora@gmail.com";

/** Set `url` to a real profile when available. Until then the UI renders them as non-clickable placeholders. */
export const SOCIALS: { label: string; handle: string; url: string | null }[] = [
  {
    label: "Instagram",
    handle: "@madeby.yora",
    url: "https://www.instagram.com/madeby.yora/",
  },
  {
    label: "LinkedIn",
    handle: "/in/yourprofile",
    url: null,
  },
];