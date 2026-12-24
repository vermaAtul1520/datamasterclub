"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Copy } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { upiSupport, buildUpiLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function UpiSupportCard() {
  const [copied, setCopied] = useState(false);

  async function copyUpiId() {
    try {
      await navigator.clipboard.writeText(upiSupport.payeeId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — the UPI ID is still visible to copy manually.
    }
  }

  return (
    <div className="flex max-w-md flex-col gap-4">
      <p className="text-muted-foreground">
        On your phone, pick an amount to open your UPI app. On a computer, scan the code.
      </p>

      <div className="self-start rounded-md border bg-white p-3">
        <Image
          src={upiSupport.qrImage}
          alt="Scan to pay via UPI"
          width={180}
          height={180}
        />
      </div>

      <button
        type="button"
        onClick={copyUpiId}
        className="flex items-center justify-center gap-2 min-h-11 rounded-md border border-input bg-background px-3 font-mono text-[0.9375rem] hover:border-primary"
      >
        {copied ? (
          <>
            <Check className="size-4 text-correct" /> Copied
          </>
        ) : (
          <>
            <Copy className="size-4 text-muted-foreground" />
            <span className="min-w-0 truncate">{upiSupport.payeeId}</span>
          </>
        )}
      </button>

      <div className="flex gap-2">
        {upiSupport.suggestedAmounts.map((amount) => (
          <a
            key={amount}
            href={buildUpiLink(amount)}
            className="flex min-h-11 flex-1 items-center justify-center rounded-md border border-input font-semibold hover:border-primary hover:text-primary"
          >
            ₹{amount}
          </a>
        ))}
      </div>

      <a
        href={buildUpiLink()}
        className={cn(buttonVariants({ variant: "default" }), "w-full")}
      >
        Choose another amount
      </a>
    </div>
  );
}
