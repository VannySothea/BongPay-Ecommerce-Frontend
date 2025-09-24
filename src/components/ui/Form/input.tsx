import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const inputVariants = cva(
  "file:text-foreground placeholder:text-muted-foreground selection:bg-primary rounded-md selection:text-primary-foreground dark:bg-input/30 px-4 py-4 text-base outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-[1px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "w-full bg-accent",
        search: "w-full border-input flex min-w-0 border bg-transparent",
        digitBox: "w-16 h-20 border border-ring text-center !text-2xl"
      },
      inputSize: {
        default: "h-14",
        sm: "h-8 text-sm px-2",
        lg: "h-12 text-lg px-4",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "default",
    },
  }
)

interface InputProps
  extends React.ComponentProps<"input">,
    Omit<VariantProps<typeof inputVariants>, "size"> {
  asChild?: boolean
  inputSize?: "default" | "sm" | "lg"
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, inputSize, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "input"
    return (
      <Comp
        ref={ref}
        data-slot="input"
        className={cn(inputVariants({ variant, inputSize, className }))}
        {...props}
      />
    )
  }
)

Input.displayName = "Input"

export { Input, inputVariants }
