"use server";

import type { Post } from "@/generated/prisma/client";
import { z } from "zod";
import { db } from "@/db";
import { auth } from "@/auth";

const createPostSchema = z.object({
  title: z.string().min(3),
  content: z.string().min(5),
});

interface CreatePostFormState {
  errors: {
    title?: string[];
    content?: string[];
    _form?: string[];
  };
}

export async function createPost(
  formState: CreatePostFormState,
  formData: FormData,
): Promise<CreatePostFormState> {
  const result = createPostSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
  });

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    };
  }

  const session = await auth();
  if (!session || !session.user) {
    return {
      errors: {
        _form: ["You must be signed in!"],
      },
    };
  }

  return {
    errors: {},
  };
}
