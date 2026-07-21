"use client";

import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

const StaggerContext = createContext(false);

interface StaggerListProps {
  children: ReactNode;
  className?: string;
}

export function StaggerList({ children, className }: StaggerListProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} className={className}>
      <StaggerContext.Provider value={inView}>
        {Children.map(children, (child, index) => {
          if (!isValidElement(child)) return child;
          const el = child as ReactElement<{ style?: CSSProperties }>;
          return cloneElement(el, {
            style: {
              transitionDelay: inView ? `${index * 60}ms` : undefined,
              ...el.props.style,
            },
          });
        })}
      </StaggerContext.Provider>
    </div>
  );
}

export function StaggerItem({
  children,
  className,
  style,
}: StaggerListProps & { style?: CSSProperties }) {
  const inView = useContext(StaggerContext);

  return (
    <div
      className={cn(
        "transition-all duration-500 ease-out motion-reduce:transition-none",
        inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}
