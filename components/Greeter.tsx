"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { ico } from "@/components/Ext";
import { greeting } from "@/lib/content";

const STAY_MS = 30_000;

/**
 * The site hand who delivers the set. He walks in on every page load, stands
 * on the bottom sheet border and leaves after 30 seconds or when dismissed.
 */
export default function Greeter() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setGone(true), STAY_MS);
    return () => clearTimeout(t);
  }, []);

  if (gone) return null;

  return (
    <aside className="greeter" aria-label="Welcome">
      <Image
        className="greeter__worker"
        src="/construction-worker.png"
        alt=""
        width={200}
        height={338}
        sizes="96px"
      />
      <div className="greeter__note">
        <span className="tag dimtext">Field note</span>
        <p>{greeting}</p>
        <button
          className="greeter__close"
          type="button"
          onClick={() => setGone(true)}
        >
          <X {...ico} size={16} />
          <span className="sr">Dismiss</span>
        </button>
      </div>
    </aside>
  );
}
