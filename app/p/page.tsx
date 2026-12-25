"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { OperatorCard } from "@/components/operator-card";
import { Button } from "@/components/ui/button";
import { parseShare } from "@/lib/share";

function Inner() {
  const q = useSearchParams();
  const d = parseShare(new URLSearchParams(q.toString()));
  if (!d) return <div className="bevel mx-auto max-w-md p-6 text-center"><h1 className="font-pixel text-2xl">Card not found</h1><p className="mt-2 text-sm text-muted-foreground">This link is missing its operator data.</p><Link href="/studio"><Button className="mt-4" variant="accent">Draw your own</Button></Link></div>;
  return (
    <>
      <OperatorCard data={d}><Link href="/studio"><Button variant="outline">Draw yours</Button></Link></OperatorCard>
      <p className="mx-auto mt-4 max-w-3xl text-center font-label text-[9px] tracking-widest on-desk opacity-70">SHARED CARDS ARE SELF-REPORTED. SIGN IN FOR A VERIFIED PROFILE.</p>
    </>
  );
}
export default function SharedOperator() {
  return <AppShell><Suspense><Inner /></Suspense></AppShell>;
}
