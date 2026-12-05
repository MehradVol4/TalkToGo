import TopicCreateForm from "./components/topics/topic-create-from";
import TopicList from "./components/topics/topic-list";
import PostList from "./components/posts/post-list";
import { fetchTopPosts } from "@/db/queries/post";

export default function Home() {
  return (
    <>
      <div className="grid grid-cols-4 gap-4 p-4">
        <div className="col-span-3">
          <h1 className="text-xl m-2">Top Posts</h1>
          <PostList fetchData={() => fetchTopPosts()} />
        </div>
        <div className="border shadow p-2">
          <TopicCreateForm />
          <TopicList />
        </div>
      </div>
    </>
  );
}
