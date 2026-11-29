"use server";
import { z } from "zod";

export async function createTopic(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  var schema = z.object({
    title: z.string().min(1).max(25),
    content: z.string().min(8),
  });
  schema.parse({ title, content });
}
