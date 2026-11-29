"use client";

import { createTopic } from "@/app/actions/create-topic";
import {
  Input,
  Button,
  TextArea,
  Popover,
  PopoverTrigger,
  PopoverContent,
  TextField,
  FieldError,
} from "@heroui/react";
import { useFormState } from "react-dom";

function TopicCreateForm() {
  const [formState, action] = useFormState(createTopic, {
    errors: {},
  });

  return (
    <Popover>
      <PopoverTrigger>
        <Button variant="primary">New Topic</Button>
      </PopoverTrigger>

      <PopoverContent className="w-80 p-4">
        <form action={action} method="POST" className="flex flex-col gap-3">
          <TextField isInvalid={!!formState.errors.title}>
            <h3>Create New Topic</h3>
            <Input name="title" placeholder="Title" />
            <FieldError>{formState.errors.title?.join(", ")}</FieldError>
          </TextField>
          <TextField isInvalid={!!formState.errors.content}>
            <h3>Content</h3>
            <TextArea name="content" placeholder="This Topic is about..." />
            <FieldError>{formState.errors.content?.join(", ")}</FieldError>
          </TextField>
          {formState.errors._form && (
            <div className="text-red-500 text-sm">
              {formState.errors._form.join(", ")}
            </div>
          )}
          <Button type="submit" variant="primary">
            Create
          </Button>
        </form>
      </PopoverContent>
    </Popover>
  );
}

export default TopicCreateForm;
