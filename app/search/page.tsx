import type { Metadata } from "next";
import SearchView from "./_components/SearchView";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search the freezer — find jackets, knitwear, tailoring, trousers and shoes across the Scoop collection.",
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  return <SearchView />;
}
