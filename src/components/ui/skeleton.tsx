import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-xl bg-primary/20 border-[3px] border-black", className)}
      {...props}
    />
  )
}

export { Skeleton }
