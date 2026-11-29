import { createTopic } from "@/app/actions/create-topic";
import {
  Input,
  Button,
  TextArea,
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@heroui/react";

function TopicCreateForm() {
  return (
    <Popover>
      <PopoverTrigger>
        <Button variant="primary">New Topic</Button>
      </PopoverTrigger>

      <PopoverContent className="w-80 p-4">
        <form
          action={createTopic}
          method="POST"
          className="flex flex-col gap-3"
        >
          <h3>Create New Topic</h3>
          <Input name="title" placeholder="Title" />
          <h3>Content</h3>
          <TextArea name="content" placeholder="This Topic is about..." />

          <Button type="submit" variant="primary">
            Create
          </Button>
        </form>
      </PopoverContent>
    </Popover>
  );
}

export default TopicCreateForm;
