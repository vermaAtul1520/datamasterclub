import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMeta } from "@/lib/page-meta";
import { socialLinks } from "@/lib/site-config";

export const metadata: Metadata = pageMeta(
  "/privacy",
  "Privacy",
  "What Data Master Club stores when you ask for notes or practise on the site, why, and how to have it removed."
);

const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
    {children}
  </a>
);

// Keep this true to the code: app/api/subscribe/route.ts (what is sent),
// lib/traffic-source.ts and lib/progress.ts (what stays in the browser).
export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 text-lg sm:px-6 sm:py-14 [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
      <h1 className="display text-5xl sm:text-6xl">Privacy</h1>
      <p className="text-muted-foreground">Last updated 25 December 2026</p>

      <h2 className="title mt-10 text-2xl">When you ask for notes</h2>
      <p>We store what you type in the form, so we can email you the PDFs:</p>
      <ul>
        <li>your name and email address</li>
        <li>the topics you chose</li>
        <li>your message about a UPI contribution, if you wrote one</li>
        <li>
          the time, the page you arrived on and where you came from, such as Instagram or LinkedIn, so we know
          which posts help people find the notes
        </li>
      </ul>
      <p>This is kept in a Google Sheet and handled by Google’s services.</p>

      <h2 className="title mt-10 text-2xl">When you practise</h2>
      <p>
        The problems you solve and the topics you tick are saved only in your own browser. So is where you first
        came from. SQL you write runs on your device and isn’t sent to us. Clearing your browser’s data for this
        site removes all of it.
      </p>

      <h2 className="title mt-10 text-2xl">Other services on the site</h2>
      <ul>
        <li>Vercel Analytics counts visits and actions, such as a solved problem. It doesn’t use cookies.</li>
        <li>
          Instagram posts shown on the site load from Instagram when you scroll to them. Instagram may set
          cookies and see that you viewed them.
        </li>
        <li>UPI contributions happen in your own UPI app. We don’t see your bank details.</li>
      </ul>

      <h2 className="title mt-10 text-2xl">See, correct or remove your details</h2>
      <p>
        Send a message to Data Master Club on <Out href={socialLinks.instagram}>Instagram</Out> or to Krishna Verma
        on <Out href={socialLinks.linkedin}>LinkedIn</Out>, with the email address you used.
      </p>
    </div>
  );
}
