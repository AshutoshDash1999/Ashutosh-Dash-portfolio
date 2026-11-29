import { cacheLife } from "next/cache";
import { Reveal } from "@/components/ui/reveal";

async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer(): Promise<React.JSX.Element> {
  const year = await getCurrentYear();

  return (
    <footer className="border-t-4 border-border py-8 md:py-8">
      <Reveal className="px-6 md:px-12">
        <div className="text-center text-foreground">
          <p className="text-base md:text-base">
            © {year} Ashutosh Dash. All rights reserved.
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
