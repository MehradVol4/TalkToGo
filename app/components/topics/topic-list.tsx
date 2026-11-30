import Link from "next/link";
import { Chip } from "@heroui/react";
import { db } from "@/db";
import path from "@/app/paths";

export default async function TopicList() {
  const topics = await db.topic.findMany();
  const renderedTopics = topics.map((topic) => {
    return (
      <div key={topic.id}>
        <Link href={path.topicShow(topic.slug)}>
          <Chip color="warning" variant="soft">
            {topic.slug}
          </Chip>
        </Link>
      </div>
    );
  });
  return <div className="grid grid-cols-3 gap-2 m-2">{renderedTopics}</div>;
}
