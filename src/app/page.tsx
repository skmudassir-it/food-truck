import type { Metadata } from "next";
import { HomeClient } from "./HomeClient";

export const metadata: Metadata = {
  title: "UrbanBite Food Truck Co. | Gourmet Eats, Wherever You Are",
  description: "Gourmet food truck catering in Portland. Private events, corporate catering, meal prep, and street food for festivals.",
};

export default function HomePage() {
  return <HomeClient />;
}
