import { sanityClient } from "./client";

export async function getBlogPosts(limit = 10) {
  return sanityClient.fetch(
    `*[_type == "post"] | order(publishedAt desc) [0...$limit] {
      _id,
      title,
      slug,
      excerpt,
      mainImage,
      publishedAt,
      categories,
      author->{ name, image }
    }`,
    { limit }
  );
}

export async function getBlogPost(slug: string) {
  return sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      excerpt,
      mainImage,
      body,
      publishedAt,
      categories,
      author->{ name, image, bio }
    }`,
    { slug }
  );
}

export async function getTestimonials() {
  return sanityClient.fetch(
    `*[_type == "testimonial"] | order(_createdAt desc) {
      _id,
      name,
      role,
      company,
      content,
      rating,
      image
    }`
  );
}

export async function getTeamMembers() {
  return sanityClient.fetch(
    `*[_type == "teamMember"] | order(order asc) {
      _id,
      name,
      role,
      bio,
      image,
      linkedin
    }`
  );
}

export async function getClientLogos() {
  return sanityClient.fetch(
    `*[_type == "clientLogo"] | order(order asc) {
      _id,
      name,
      logo,
      website
    }`
  );
}
