"use client";

import dynamic from "next/dynamic";

const ShowroomHero = dynamic(() => import("./ShowroomHero"), {
  ssr: false,
});

export default function ShowroomHeroClient() {
  return <ShowroomHero />;
}