"use client";

import { useFormStatus } from "react-dom";
import { Button, Spinner } from "@heroui/react";

interface FormButtonProps {
  children: React.ReactNode;
}

export default function FormButton({ children }: FormButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" isPending={pending}>
      {({ isPending }) => (
        <>
          {isPending && <Spinner size="md"/>}
          {children}
        </>
      )}
    </Button>
  );
}
