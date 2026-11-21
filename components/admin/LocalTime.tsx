"use client";

import { useEffect, useState } from "react";

/** Shows a date in the viewer's own timezone (the server's could be anywhere). */
export default function LocalTime({ iso }: { iso: string }) {
  const [text, setText] = useState("");
  useEffect(() => {
    setText(
      new Date(iso).toLocaleString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }),
    );
  }, [iso]);
  return <time dateTime={iso}>{text || iso.slice(0, 10)}</time>;
}
