"use server";
import { auth } from "@/auth";
import { z } from "zod";

const createTopicSchema = z.object({
  title: z.string().min(1).max(25),
  content: z.string().min(8),
});

interface CreateTopicFormState {
  errors: {
    title?: string[];
    content?: string[];
    _form?: string[];
  };
}

export async function createTopic(
  formState: CreateTopicFormState,
  formData: FormData,
): Promise<CreateTopicFormState> {
  const result = createTopicSchema.safeParse({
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
        _form: ["You must be logged in to create a topic."],
      },
    };
  }

  return {
    errors: {},
  };
}
