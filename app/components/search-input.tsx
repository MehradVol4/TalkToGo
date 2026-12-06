"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { search } from "../actions";

export default function SearchInput() {
  const searchParams = useSearchParams();

  return (
    <>
      <form action={search}>
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-default-400"
        />

        <input
          name="term"
          defaultValue={searchParams.get("term") || ""}
          type="search"
          placeholder="Search..."
          className="w-full rounded-2sm bg-background-tertiary py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary"
        />
      </form>
    </>
  );
}
