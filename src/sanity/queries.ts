import { client } from "./client"

export async function getSiteSettings() {
  return client.fetch(
    `*[_type == "siteSettings"][0]{
      title,
      description,
      phone,
      email,
      address,
      serviceTimes,
      socialLinks,
      givingUrl,
      liveStreamUrl
    }`
  )
}

export async function getStaffMembers() {
  return client.fetch(
    `*[_type == "staffMember"] | order(order asc){
      _id,
      name,
      title,
      email,
      phone,
      photo,
      bio,
      order
    }`
  )
}

export async function getSermons(limit = 20) {
  return client.fetch(
    `*[_type == "sermon"] | order(date desc)[0...$limit]{
      _id,
      title,
      slug,
      date,
      description,
      scripture,
      youtubeUrl,
      image,
      "speaker": speaker->name,
      "series": series->{title, slug, image}
    }`,
    { limit }
  )
}

export async function getSermonSeries() {
  return client.fetch(
    `*[_type == "sermonSeries"] | order(startDate desc){
      _id,
      title,
      slug,
      description,
      image,
      startDate,
      endDate,
      "sermonCount": count(*[_type == "sermon" && references(^._id)])
    }`
  )
}

export async function getUpcomingEvents() {
  const now = new Date().toISOString()
  return client.fetch(
    `*[_type == "event" && date >= $now] | order(date asc)[0...10]{
      _id,
      title,
      slug,
      date,
      endDate,
      description,
      image,
      location,
      registrationUrl
    }`,
    { now }
  )
}

export async function getMinistries(category?: string) {
  const filter = category
    ? `*[_type == "ministry" && category == $category]`
    : `*[_type == "ministry"]`
  return client.fetch(
    `${filter} | order(order asc){
      _id,
      title,
      slug,
      category,
      description,
      schedule,
      location,
      image,
      "contactName": contact->name,
      "contactEmail": contact->email
    }`,
    { category }
  )
}

export async function getMissionPartners() {
  return client.fetch(
    `*[_type == "missionPartner"] | order(order asc){
      _id,
      name,
      location,
      description,
      photo,
      website,
      order
    }`
  )
}

export async function getServiceOpportunities() {
  return client.fetch(
    `*[_type == "serviceOpportunity"] | order(order asc){
      _id,
      title,
      description,
      schedule,
      image,
      signupUrl,
      "contactName": contact->name
    }`
  )
}

export async function getPreschoolClasses() {
  return client.fetch(
    `*[_type == "preschoolClass"] | order(order asc){
      _id,
      name,
      ageRange,
      schedule,
      tuition,
      description,
      order
    }`
  )
}

export async function getPage(slug: string) {
  return client.fetch(
    `*[_type == "page" && slug.current == $slug][0]{
      title,
      slug,
      body,
      seoTitle,
      seoDescription
    }`,
    { slug }
  )
}
