"use client";

import { useEffect, useState } from "react";
import { onDoneTipsChange, readDoneTips } from "@/lib/done-tips";

// "3 of 34 tips done" & a bar, at the top of a guide's contents.
export default function TipProgress({ tipIds }: { tipIds: string[] }) {
  const [done, setDone] = useState(0);

  useEffect(() => {
    const update = () => {
      const saved = new Set(readDoneTips());
      setDone(tipIds.filter((id) => saved.has(id)).length);
    };
    update();
    return onDoneTipsChange(update);
  }, [tipIds]);

  return (
    <>
      <p role="status">{done} of {tipIds.length} tips done</p>
      <div className="toc-bar" aria-hidden="true">
        <div style={{ width: `${(done / tipIds.length) * 100}%` }} />
      </div>
    </>
  );
}
