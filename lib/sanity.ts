import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, sanityEnabled } from "@/sanity/env";

const client = sanityEnabled
  ? createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published" })
  : null;

/** Fetch from Sanity. Returns null when Sanity is not set up or the request fails. */
export async function sanityFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(query, params, { next: { revalidate: 60, tags: ["sanity"] } });
  } catch (err) {
    console.error("[sanity] fetch failed, using placeholder content", err);
    return null;
  }
}
