import { redirect } from "next/navigation";

/** Alias — brand library is the studio home at `/`. */
export default function BrandsAliasPage() {
  redirect("/");
}
