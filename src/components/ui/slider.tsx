import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

import { cn } from "@/lib/utils";

/**
 * Single-thumb slider. Radix doesn't inherit `dir` from the document, so RTL is set here: the
 * minimum sits at the start (right) edge and arrow keys follow the reading direction.
 * `aria-label` / `aria-valuetext` go on the thumb, the element that has role="slider".
 */
const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(
  (
    { className, "aria-label": ariaLabel, "aria-valuetext": ariaValueText, dir = "rtl", ...props },
    ref,
  ) => (
    <SliderPrimitive.Root
      ref={ref}
      dir={dir}
      className={cn(
        "relative flex h-11 w-full cursor-pointer touch-none items-center select-none data-[disabled]:cursor-default data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-primary/15">
        <SliderPrimitive.Range className="absolute h-full bg-primary" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        aria-label={ariaLabel}
        aria-valuetext={ariaValueText}
        className="block size-7 rounded-full border-2 border-primary bg-background shadow-md transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
      />
    </SliderPrimitive.Root>
  ),
);
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
