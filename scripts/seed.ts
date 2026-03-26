import { createClient } from "@sanity/client"

const client = createClient({
  projectId: "mklf3pq8",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_WRITE_TOKEN,
})

const staff = [
  { name: "Joe Sanford", title: "Senior Pastor", email: "joe@franklingrace.org", order: 1 },
  { name: "Ceciliah Igweta-Keega", title: "Associate Pastor", email: "ceciliah@franklingrace.org", order: 2 },
  { name: "Laura Bowman", title: "Business Manager", email: "laura@franklingrace.org", order: 3 },
  { name: "Amber Whitman", title: "Office Manager", email: "amber@franklingrace.org", order: 4 },
  { name: "Susan Nyquist", title: "Director of Family Ministries", email: "susan@franklingrace.org", order: 5 },
  { name: "Kelli Moss", title: "Coordinator of Congregational Care", email: "kelli@franklingrace.org", order: 6 },
  { name: "Sally Lantz", title: "Bell Choir Director", email: "sally@franklingrace.org", order: 7 },
  { name: "Lisa Blackwell", title: "All God's Children Preschool Director", email: "lisa@franklingrace.org", order: 8 },
  { name: "Roger Smith", title: "Director of Worship Arts", email: "roger@franklingrace.org", order: 9 },
  { name: "Wes Colter", title: "Organist", email: "wes@franklingrace.org", order: 10 },
]

const missionPartners = [
  { name: "Chris and Robyn Zickmund", location: "Belgium", description: "Church planting and refugee ministry.", order: 1 },
  { name: "Mark and Eszti Landerholm", location: "Budapest, Hungary", description: "Children's ministry and equine therapy.", order: 2 },
  { name: "Daniel and Amanda Buck", location: "Budapest, Hungary", description: "Student ministry.", order: 3 },
  { name: "Nancy and Robert Verbeek", location: "Zurich, Switzerland", description: "Small groups and evangelism.", order: 4 },
  { name: "John and Colleen Eisenberg", location: "Paraguay", description: "Family ministry and Alpha Course.", order: 5 },
  { name: "Sally Barrett", location: "Slovenia", description: "Discipleship, Bible studies, and English classes.", order: 6 },
  { name: "Tom Overton", location: "HOPE61 / One Mission Society", description: "Anti-human-trafficking ministry.", order: 7 },
  { name: "Mission Guatemala", location: "Guatemala", description: "Providing health, education, and nutrition services for Mayan communities in Guatemala.", order: 8 },
]

const serviceOpportunities = [
  { title: "Care Kit Assembly", description: "We assemble care kits with travel-sized toiletries for those in need in our community. Donations of travel-sized items are always welcome — check our Amazon wishlist for specific needs.", order: 1 },
  { title: "Blessing Box Ministry", description: "Our Blessing Box provides nonperishable food items to anyone in the community who needs them. Take what you need, leave what you can. Donations of nonperishable foods are always appreciated.", order: 2 },
  { title: "Soup's On Ministry", description: "Every Friday evening, we provide a free community meal. This ministry is open to everyone — no questions asked. Volunteers are needed to cook, serve, and clean up.", schedule: "Every Friday evening", order: 3 },
]

const ministries = [
  { title: "Seekers Class", category: "adult-class", description: "Short-term study format.", schedule: "Sundays 10:15 AM", location: "Room A105", order: 1 },
  { title: "Crusaders Class", category: "adult-class", description: "In-person + Zoom option available.", schedule: "Sundays 10:15 AM", location: "Room A101", order: 2 },
  { title: "Meet & Greet Class", category: "adult-class", schedule: "Sundays 10:15 AM", location: "OARC", order: 3 },
  { title: "Living the Questions Class", category: "adult-class", schedule: "Sundays 10:15 AM", location: "Library A104", order: 4 },
  { title: "Wednesday Morning Men's Bible Study", category: "small-group", description: "Led by Pat Manis and Steve Wakefield.", schedule: "Wednesdays 10:00 AM", location: "Room A101", order: 5 },
  { title: "Thursday Morning Women's Study", category: "small-group", schedule: "Thursdays 9:30-11:00 AM", location: "OARC", order: 6 },
  { title: "Women's Bible Study Fellowship", category: "small-group", schedule: "Thursdays 7:30 AM", location: "OARC & A101", order: 7 },
  { title: "Lunch Bunch Groups", category: "small-group", description: "Informal gatherings over lunch at local restaurants — a great way to get to know people.", schedule: "Spring (March-June), monthly", order: 8 },
  { title: "Grace Fitness: Zumba", category: "small-group", schedule: "Tue/Thu/Sat", location: "Schrader Youth Center", order: 9 },
  { title: "Grace Fitness: Uplifting Fitness", category: "small-group", schedule: "Daily", location: "Schrader Youth Center", order: 10 },
  { title: "ROOTS Youth Ministry", category: "youth", description: "A community of middle and high school students growing in faith together. Dinner at 5:30, then games and Bible study.", schedule: "Sundays 5:30-7:30 PM", location: "Schrader Youth Center (SYC)", order: 11 },
  { title: "One Room Sunday School", category: "children", description: "Engaging curriculum that brings Bible stories to life for ages 4 through 6th grade.", schedule: "Sundays 10:15-10:50 AM", order: 12 },
  { title: "Super Church", category: "children", description: "Age-appropriate worship experience for ages 4 through 3rd grade in the Tree House.", schedule: "During 9:00 AM & 11:00 AM services", location: "The Tree House", order: 13 },
  { title: "Nursery", category: "children", description: "Loving care for infants through age 3 during all worship services.", schedule: "Saturday evening & Sunday mornings", order: 14 },
]

const preschoolClasses = [
  { name: "Wonderful 1's", ageRange: "12-24 months", schedule: "Friday, 9-11am or 12-2pm", tuition: "$56/month", order: 1 },
  { name: "2-Year-Olds (Mon/Wed or Tue/Thu)", ageRange: "2-year-olds", schedule: "8-11am", tuition: "$168/month", order: 2 },
  { name: "2-Year-Olds (Friday only)", ageRange: "2-year-olds", schedule: "Friday, 8-11am", tuition: "$84/month", order: 3 },
  { name: "3-Year-Olds (2-day)", ageRange: "3-year-olds", schedule: "2 days/week, 8-11am", tuition: "$168/month", order: 4 },
  { name: "3-Year-Olds (3-day)", ageRange: "3-year-olds", schedule: "3 days/week, 8-11am", tuition: "$252/month", order: 5 },
  { name: "Pre-K Half-Day", ageRange: "4-year-olds", schedule: "Mon-Thu, 8-11am or 12-3pm", tuition: "$336/month", order: 6 },
  { name: "Pre-K Extended Day (Mon-Thu)", ageRange: "4-year-olds", schedule: "Mon-Thu, extended hours", tuition: "$616/month", order: 7 },
  { name: "Pre-K Extended Day (Mon-Fri)", ageRange: "4-year-olds", schedule: "Mon-Fri, extended hours", tuition: "$770/month", order: 8 },
  { name: "Fantastic 5's", ageRange: "5-year-olds", schedule: "Mon-Fri, 8am-1:30pm", tuition: "$770/month", order: 9 },
]

const siteSettings = {
  _id: "siteSettings",
  _type: "siteSettings",
  title: "Grace United Methodist Church",
  description: "A welcoming community of faith serving Franklin, Shelbyville, Trafalgar, Greenwood and surrounding communities since 1825.",
  phone: "(317) 736-7962",
  email: "office@franklingrace.org",
  address: {
    street: "1300 E Adams Dr",
    city: "Franklin",
    state: "IN",
    zip: "46131",
  },
  serviceTimes: [
    { _key: "sat", name: "Saturday Evening", day: "Saturday", time: "5:30 PM" },
    { _key: "sun9", name: "Sunday Morning", day: "Sunday", time: "9:00 AM" },
    { _key: "sun11", name: "Sunday Morning", day: "Sunday", time: "11:00 AM" },
    { _key: "ss", name: "Sunday School", day: "Sunday", time: "10:15 AM" },
  ],
  socialLinks: {
    facebook: "https://www.facebook.com/GraceUMCFranklin",
    youtube: "https://www.youtube.com/channel/UCx220HWqTuP3QxQhrq1KGrg",
  },
  givingUrl: "https://giving.ncsservices.org/dl/?uid=ncs-1740",
  liveStreamUrl: "https://www.youtube.com/channel/UCx220HWqTuP3QxQhrq1KGrg",
}

function slug(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
}

async function seed() {
  const transaction = client.transaction()

  // Site settings
  transaction.createOrReplace(siteSettings)

  // Staff
  for (const member of staff) {
    transaction.createOrReplace({
      _id: `staff-${slug(member.name)}`,
      _type: "staffMember",
      ...member,
    })
  }

  // Mission partners
  for (const partner of missionPartners) {
    transaction.createOrReplace({
      _id: `partner-${slug(partner.name)}`,
      _type: "missionPartner",
      ...partner,
    })
  }

  // Service opportunities
  for (const opp of serviceOpportunities) {
    transaction.createOrReplace({
      _id: `service-${slug(opp.title)}`,
      _type: "serviceOpportunity",
      ...opp,
    })
  }

  // Ministries
  for (const ministry of ministries) {
    transaction.createOrReplace({
      _id: `ministry-${slug(ministry.title)}`,
      _type: "ministry",
      ...ministry,
      slug: { _type: "slug", current: slug(ministry.title) },
    })
  }

  // Preschool classes
  for (const cls of preschoolClasses) {
    transaction.createOrReplace({
      _id: `preschool-${slug(cls.name)}`,
      _type: "preschoolClass",
      ...cls,
    })
  }

  console.log("Committing transaction...")
  const result = await transaction.commit()
  console.log(`Done! Created/updated ${result.documentIds.length} documents.`)
}

seed().catch((err) => {
  console.error("Seed failed:", err.message)
  process.exit(1)
})
