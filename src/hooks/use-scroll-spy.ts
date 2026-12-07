"use client";

import { useEffect, useState } from "react";

export function useScrollSpy(sectionIds: string[], options?: IntersectionObserverInit): string {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let topId = activeId;
        let topRatio = 0;
        for (const [id, ratio] of visibleRatios) {
          if (ratio > topRatio) {
            topRatio = ratio;
            topId = id;
          }
        }
        // Nothing in the reading band (top of the page, or a section that is
        // not in the nav): show no active item rather than a stale one.
        setActiveId(topRatio > 0 ? topId : "");
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: [0, 0.25, 0.5, 0.75, 1], ...options }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join(",")]);

  return activeId;
}
