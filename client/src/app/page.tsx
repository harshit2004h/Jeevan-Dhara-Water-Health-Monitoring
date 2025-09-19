import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Hello</h1>
      <Link href="/signin">
        <Button
          variant="outline"
          className="text-white border-white bg-transparent hover:bg-white hover:texxt-primary-700 rounded-lg"
        >
          Sign In
        </Button>
      </Link>
      <Link href="/signup">
        <Button
          variant="secondary"
          className="bg-secondary-600 hover:bg-white hover:text-primary-700 rounded-lg"
        >
          Sign Up
        </Button>
      </Link>
    </div>
  );
}
