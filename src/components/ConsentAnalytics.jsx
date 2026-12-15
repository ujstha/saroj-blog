"use client";

/* eslint-disable tailwindcss/classnames-order */

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import Link from "next/link";
import { useEffect, useState } from "react";

const CONSENT_KEY = "saroj-analytics-consent";

export function ConsentAnalytics() {
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    setConsent(localStorage.getItem(CONSENT_KEY));
  }, []);

  const choose = (value) => {
    localStorage.setItem(CONSENT_KEY, value);
    setConsent(value);
  };

  return (
    <>
      {consent === "accepted" && <AnalyticsScripts />}
      {consent === null && (
        <aside
          role="dialog"
          aria-label="Cookie preferences"
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-2xl border border-primary/10 bg-background/95 p-4 text-sm text-secondary shadow-2xl backdrop-blur md:inset-x-auto md:right-5 md:bottom-5"
        >
          <p>
            This site uses optional analytics to understand visits and improve
            the archive. You can read the <Link className="underline" href="/privacy">privacy notice</Link>.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => choose("accepted")} className="rounded-full bg-primary px-4 py-2 font-semibold text-background">Accept analytics</button>
            <button type="button" onClick={() => choose("rejected")} className="rounded-full border border-primary/15 px-4 py-2 font-semibold text-primary">Reject optional cookies</button>
          </div>
        </aside>
      )}
    </>
  );
}

function AnalyticsScripts() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const gaId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID;
  return (
    <>
      {gtmId && (
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}
      {gaId && (
        <>
          <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      <SpeedInsights />
      <Analytics />
    </>
  );
}
