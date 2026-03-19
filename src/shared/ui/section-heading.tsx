import { cn } from "@/shared/lib/utils";

type SectionHeadingProps = {
  kicker?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export const SectionHeading = ({
  kicker,
  title,
  description,
  align = "left",
  className
}: SectionHeadingProps) => (
  <header className={cn("space-y-4", align === "center" && "mx-auto text-center", className)}>
    {kicker ? <p className="editorial-kicker">{kicker}</p> : null}
    <h2 className="font-display text-4xl uppercase leading-[0.95] tracking-tightest md:text-6xl">{title}</h2>
    {description ? <p className="max-w-2xl text-sm text-muted-foreground md:text-base">{description}</p> : null}
  </header>
);