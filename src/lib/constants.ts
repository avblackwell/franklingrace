export const SITE = {
  name: "Grace United Methodist Church",
  shortName: "Grace UMC",
  tagline: "Growing in Grace Together",
  description:
    "Grace United Methodist Church in Franklin, Indiana — a welcoming community of faith serving Franklin, Shelbyville, Trafalgar, Greenwood and surrounding communities.",
  url: "https://www.franklingrace.org",
  phone: "(317) 736-7962",
  email: "office@franklingrace.org",
  address: {
    street: "1300 E Adams Dr",
    city: "Franklin",
    state: "IN",
    zip: "46131",
  },
  social: {
    facebook: "https://www.facebook.com/GraceUMCFranklin",
    youtube: "https://www.youtube.com/channel/UCx220HWqTuP3QxQhrq1KGrg",
  },
  serviceTimes: [
    { name: "Saturday Evening", time: "5:30 PM" },
    { name: "Sunday Morning", time: "9:00 AM" },
    { name: "Sunday Morning", time: "11:00 AM" },
    { name: "Sunday School", time: "10:15 AM" },
  ],
  givingUrl: "https://giving.ncsservices.org/dl/?uid=ncs-1740",
  liveStreamUrl: "https://www.youtube.com/channel/UCx220HWqTuP3QxQhrq1KGrg",
  appLinks: {
    ios: "https://itunes.apple.com/us/app/grace-umc-franklin-in/id1451872207",
    android:
      "https://play.google.com/store/apps/details?id=com.app_gracein.layout",
  },
} as const

export type NavItem = {
  label: string
  href: string
  children?: NavItem[]
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Staff", href: "/about/staff" },
      { label: "What to Expect", href: "/about/what-to-expect" },
      { label: "What We Believe", href: "/about/what-we-believe" },
      { label: "Institutional Partners", href: "/about/partners" },
    ],
  },
  {
    label: "Worship",
    href: "/worship",
    children: [
      { label: "Service Times", href: "/worship" },
      { label: "Sermons", href: "/worship/sermons" },
      { label: "Live Stream", href: "/worship/live" },
    ],
  },
  {
    label: "Connect",
    href: "/connect",
    children: [
      { label: "Adult Classes", href: "/connect/adult-classes" },
      { label: "Small Groups", href: "/connect/small-groups" },
      { label: "Youth", href: "/connect/youth" },
      { label: "Children", href: "/connect/children" },
    ],
  },
  {
    label: "Missions",
    href: "/missions",
    children: [
      { label: "Service Opportunities", href: "/missions/service-opportunities" },
      { label: "Ministry Partners", href: "/missions/partners" },
    ],
  },
  {
    label: "Preschool",
    href: "/preschool",
    children: [
      { label: "About", href: "/preschool" },
      { label: "Classes & Tuition", href: "/preschool/classes" },
      { label: "Kroger Rewards", href: "/preschool/kroger-rewards" },
    ],
  },
  { label: "Give", href: "/give" },
  { label: "Contact", href: "/contact" },
]
