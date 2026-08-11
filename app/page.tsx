import { Console } from "@/components/Console";
import { PATIENTS } from "@/lib/data";

export default function Page() {
  return <Console patients={PATIENTS} />;
}
