"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import PlatformLogo from "@/components/PlatformLogo";
import StatusLabel from "@/components/StatusLabel";
import { platforms } from "@/lib/platforms";

export default function PlatformExplorer() {
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [index, setIndex] = useState(0);
  const platform = platforms[index];

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = platforms.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (next === undefined) {
      return;
    }

    event.preventDefault();
    setIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div className="explorer__tabs" role="tablist" aria-label="Platforms">
        {platforms.map((item, position) => (
          <button
            key={item.id}
            ref={(node) => {
              tabRefs.current[position] = node;
            }}
            type="button"
            role="tab"
            id={`${baseId}-${item.id}`}
            aria-selected={position === index}
            aria-controls={`${baseId}-panel`}
            tabIndex={position === index ? 0 : -1}
            onClick={() => setIndex(position)}
            onKeyDown={onKeyDown}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-${platform.id}`}
        className="explorer__panel"
      >
        <div className="explorer__logo">
          <PlatformLogo key={platform.id} id={platform.id} />
        </div>
        <div>
          <StatusLabel status={platform.status} />
          <h3 className="h-item mt-3">{platform.name}</h3>
          <p className="prose !mt-2">{platform.summary}</p>
          <div className="link-row">
            <Link href={`/companies#${platform.id}`} className="arrow-link">
              View on Platforms <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
