import { cn } from "@/lib/utils";

export const SectionHeading = ({
  title,
  children,
  className,
}: {
  title: string;
  children?: React.ReactNode;
  className?: string;
}) => (
  <div className={className}>
    <h2
      className={cn("text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl")}
    >
      {title}
    </h2>
    {children && (
      <div className="mt-4 text-lg leading-relaxed text-muted-foreground">{children}</div>
    )}
  </div>
);
