import Link from "next/link";

import { Button } from "@/shared/ui/button";
import { routes } from "@/shared/constants/routes";

export default function NotFound() {
  return (
    <main className="container-x flex min-h-screen flex-col items-start justify-center gap-6 py-20">
      <p className="editorial-kicker">404</p>
      <h1 className="editorial-title max-w-xl">Not In This Archive.</h1>
      <p className="max-w-md text-muted-foreground">
        The page moved, expired, or was never meant for everyone.
      </p>
      <Button asChild>
        <Link href={routes.home}>Back To Frontline</Link>
      </Button>
    </main>
  );
}