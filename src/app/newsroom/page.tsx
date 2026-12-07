import { Metadata } from "next";
import NewsroomSection from "@/sections/NewsroomSection";

export const metadata: Metadata = {
  title: "Newsroom | Space AI",
  description: "Latest news and announcements from Space AI.",
  alternates: { canonical: "https://pmspace.ai/newsroom/" },
};

export default function NewsroomPage() {
  return <NewsroomSection />;
}