import Link from "next/link";
import HeaderAuth from "./header-auth";
import SearchInput from "./search-input";
import { Suspense } from "react";
export default async function Header() {
  return (
    <header className="mb-6 border-b">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4">
        <Link href="/" className="shrink-0 text-2xl font-bold">
          Talk To Go
        </Link>

        <div className="flex flex-1 justify-center">
          <div className="relative w-full max-w-md">
            <Suspense>
              <SearchInput />
            </Suspense>
          </div>
        </div>

        <div className="shrink-0">
          <HeaderAuth />
        </div>
      </nav>
    </header>
  );
}
