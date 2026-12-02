"use client";

import {
  Button,
  FieldError,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  TextField,
} from "@heroui/react";
import { useActionState } from "react";
import FormButton from "../common/form-button";
import { createPost } from "@/app/actions/create-post";

interface PostCreateFormProps {
  slug:string;
}


export default function PostCreateForm({slug}:PostCreateFormProps) {  
  const [formState, action] = useActionState(createPost.bind(null,slug), {
    errors: {},
  });

  return (
    <Popover>
      <PopoverTrigger>
        <Button variant="primary">Create a Post</Button>
      </PopoverTrigger>
      <PopoverContent>
        <form action={action}>
          <div className="flex flex-col gap-4 w-80 m-2">
            <h3 className="text-lg">Create a post</h3>
            <TextField isInvalid={!!formState.errors.title}>
              <Input name="title" placeholder="Post Title" />
              <FieldError>{formState.errors.title?.join(", ")}</FieldError>
            </TextField>
            <TextField isInvalid={!!formState.errors.content}>
              <Input name="content" placeholder="Post content" />
              <FieldError>{formState.errors.content?.join(",")}</FieldError>
            </TextField>
            {formState.errors._form && (
              <div className="text-red-500 text-sm">
                {formState.errors._form.join(", ")}
              </div>
            )}
            <FormButton>Create Post</FormButton>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  );
}
