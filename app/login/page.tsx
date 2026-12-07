import type { Metadata } from "next";
import data from "@/data/data.json";
import AuthFormSection from "@/components/sections/Auth/AuthFormSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: "Login / Register" };

export default function Login() {
  return (
    <>
      <AuthFormSection data={sections.AuthForm.variants.DineLuxAuth1} />
    </>
  );
}
