import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
const styles = cva(
  "inline-flex items-center justify-center rounded-full gap-4 bg-[#f6f2e8] text-[#161615] transition-transform hover:-translate-y-1 font-bold text-sm px-6 h-[50px]",
);
export function Button({
  asChild,
  className,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Component = asChild ? Slot : "button";
  return <Component className={twMerge(styles(), className)} {...props} />;
}
