"use client";

import { useEffect } from "react";
import { recall, remember } from "@/lib/visit";

export default function ConsoleSignature() {
  useEffect(() => {
    if (recall("signature")) return;
    remember("signature");
    window.console.log(
      "%c" + String.raw`
      (  )  (
       )  )  )
     .--------.
     |        |==.
     |        |  |
      \______/=='
    '----------'

Inspecting the console? Good instinct. Always verify under the hood. — Hassan Alloush`,
      "color:#c5a46d;font:600 13px monospace"
    );
    window.console.log("https://github.com/hassan-developer-7\nmailto:hassan.alloush.dev@gmail.com");
  }, []);
  return null;
}
