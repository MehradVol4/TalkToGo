"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  TextField,
  TextArea,
  Label,
  FieldError,
  Button,
} from "@heroui/react";

import FormButton from "@/app/components/common/form-button";
import { createComment } from "@/app/actions";

interface CommentCreateFormProps {
  postId: string;
  parentId?: string;
  startOpen?: boolean;
}

export default function CommentCreateForm({
  postId,
  parentId,
  startOpen,
}: CommentCreateFormProps) {
  const [open, setOpen] = useState(startOpen);
  const ref = useRef<HTMLFormElement | null>(null);

  const [formState, action, isPending] = useActionState(
    createComment.bind(null, { postId, parentId }),
    { errors: {} },
  );

  useEffect(() => {
    if (formState.success) {
      ref.current?.reset();

      if (!startOpen) {
        setOpen(false);
      }
    }
  }, [formState, startOpen]);

  const form = (
    <form action={action} ref={ref}>
      <div className="space-y-2 px-1">
        <TextField isInvalid={!!formState.errors.content}>
          <Label>Reply</Label>

          <TextArea
            name="content"
            placeholder="Enter your comment"
          />

          {formState.errors.content && (
            <FieldError>
              {formState.errors.content.join(", ")}
            </FieldError>
          )}
        </TextField>

        {formState.errors._form && (
          <div className="p-2 bg-red-200 border rounded border-red-400">
            {formState.errors._form.join(", ")}
          </div>
        )}

        <FormButton>
          {isPending ? "Creating..." : "Create Comment"}
        </FormButton>
      </div>
    </form>
  );

  return (
    <div>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => setOpen(!open)}
      >
        Reply
      </Button>

      {open && form}
    </div>
  );
}