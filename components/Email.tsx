"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Address is assembled in the browser so it never sits in the HTML for scrapers. */
export default function Email() {
  const addr = useSyncExternalStore(
    subscribe,
    () => ["dorianridley", "gmail.com"].join("@"),
    () => null,
  );
  return (
    <a href={addr ? `mailto:${addr}` : "#q-501"}>
      <span className="tag dimtext">Email</span>
      <b>{addr ?? "loading"}</b>
    </a>
  );
}
