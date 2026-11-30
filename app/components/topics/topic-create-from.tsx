"use client";

import { createTopic } from "@/app/actions/create-topic";
import {
  Input,
  Button,
  TextArea,
  Popover,
  TextField,
  FieldError,
} from "@heroui/react";
import FormButton from "../common/form-button";
import { useActionState } from "react";

function TopicCreateForm() {
  const [formState, action] = useActionState(createTopic, {
    errors: {},
  });

  return (
    <Popover>
      <Popover.Trigger>
        <Button variant="primary" className="px-22 mx-auto">New Topic</Button>
      </Popover.Trigger>

      <Popover.Content className="w-80 p-4">
        <Popover.Dialog>
          <form action={action} className="flex flex-col gap-3">
            <TextField isInvalid={!!formState.errors.title}>
              <h3>Create New Topic</h3>
              <Input name="title" placeholder="Title" />
              <FieldError>
                {formState.errors.title?.join(", ")}
              </FieldError>
            </TextField>

            <TextField isInvalid={!!formState.errors.content}>
              <h3>Content</h3>
              <TextArea
                name="content"
                placeholder="This Topic is about..."
              />
              <FieldError>
                {formState.errors.content?.join(", ")}
              </FieldError>
            </TextField>

            {formState.errors._form && (
              <div className="text-red-500 text-sm">
                {formState.errors._form.join(", ")}
              </div>
            )}

            <FormButton>Create</FormButton>
          </form>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}

export default TopicCreateForm;