import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "lb91d5dq",
  dataset: "production",
  apiVersion: "2025-09-10",
  useCdn: true,
});
