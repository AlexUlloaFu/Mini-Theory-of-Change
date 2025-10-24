import React, { useState, useEffect, useRef } from "react";

function ZoneCard({
  title,
  subtitle,
  children,
  footer,
  isEditable,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
  isEditable?: boolean;
}) {
  const [hasOverflow, setHasOverflow] = useState(false);
  const [allowScroll, setAllowScroll] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);
  const mutationObserverRef = useRef<MutationObserver | null>(null);

  const checkOverflow = () => {
    if (contentRef.current) {
      // Temporarily remove height constraint to measure natural content height
      const originalHeight = contentRef.current.style.height;
      const originalOverflow = contentRef.current.style.overflow;

      contentRef.current.style.height = "auto";
      contentRef.current.style.overflow = "visible";

      const naturalHeight = contentRef.current.scrollHeight;
      const containerHeight = contentRef.current.parentElement?.clientHeight || 0;

      const hasScroll = naturalHeight > containerHeight;
      setHasOverflow(hasScroll);

      contentRef.current.style.height = originalHeight;
      contentRef.current.style.overflow = originalOverflow;
    }
  };

  useEffect(() => {
    checkOverflow();

    if (contentRef.current) {
      resizeObserverRef.current = new ResizeObserver(() => {
        setTimeout(checkOverflow, 50);
      });

      resizeObserverRef.current.observe(contentRef.current);

      const childElements = contentRef.current.querySelectorAll("*");
      childElements.forEach((child) => {
        resizeObserverRef.current?.observe(child);
      });

      mutationObserverRef.current = new MutationObserver(() => {
        setTimeout(checkOverflow, 100);
      });

      mutationObserverRef.current.observe(contentRef.current, {
        childList: true,
        subtree: true,
        attributes: false,
        characterData: false,
      });
    }

    return () => {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
      }
      if (mutationObserverRef.current) {
        mutationObserverRef.current.disconnect();
      }
    };
  }, [children]);

  const handleToggleShowMore = () => {
    if (allowScroll) {
      // Show less - scroll to top
      setAllowScroll(false);
      if (contentRef.current) {
        contentRef.current.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      // Show more - enable scroll and scroll down a bit
      setAllowScroll(true);
      setTimeout(() => {
        if (contentRef.current) {
          contentRef.current.scrollTo({ top: 100, behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <div
      className={`w-full h-[500px] rounded-3xl bg-white border overflow-hidden flex flex-col ${
        isEditable ? "border-dashed border-purple border-2" : "border-gray"
      }`}
    >
      {/* Header - fixed height */}
      <div className="px-6 py-4 shrink-0">
        <div className="flex flex-col">
          <div className="text-2xl font-bold text-purple">{title}</div>
          <div className="text-sm font-semibold mt-1">{subtitle}</div>
        </div>
      </div>

      {/* Content area - scrollable */}
      <div className="flex-1 overflow-hidden px-6 pb-4">
        <div
          ref={contentRef}
          className={`h-full ${allowScroll ? "overflow-y-auto scrollbar-hide" : "overflow-hidden"}`}
        >
          <div className="min-h-full">{children}</div>
        </div>
      </div>

      {/* Show more/less button */}
      {hasOverflow && (
        <div className="px-6 pb-2 shrink-0 flex justify-center">
          <button
            onClick={handleToggleShowMore}
            className="text-gray-600 text-sm hover:text-purple"
          >
            {allowScroll ? "Show less ↑" : "Show more ↓"}
          </button>
        </div>
      )}

      {/* Footer - fixed at bottom */}
      <div className="bg-purple text-white text-center py-2 px-0 w-full shrink-0 rounded-b-3xl">
        {footer}
      </div>
    </div>
  );
}

export default ZoneCard;
