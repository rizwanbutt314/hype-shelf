"use client";

import { useQuery } from "convex/react";
import { SignInButton, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { api } from "../convex/_generated/api";
import Navbar from "./components/Navbar";

export default function Home() {
  const { isSignedIn } = useUser();
  const router = useRouter();
  const latestRecs = useQuery(api.recommendations.getLatest);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <section className="mx-auto max-w-5xl px-4 pt-20 pb-16 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
          Hype<span className="text-indigo-600">Shelf</span>
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-lg text-gray-500">
          Collect and share the stuff you&apos;re hyped about.
        </p>
        <div className="mt-8">
          {isSignedIn ? (
            <button
              onClick={() => router.push("/dashboard")}
              className="rounded-lg bg-indigo-600 px-6 py-3 text-base font-medium text-white hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              Go to Dashboard
            </button>
          ) : (
            <SignInButton mode="modal">
              <button className="rounded-lg bg-indigo-600 px-6 py-3 text-base font-medium text-white hover:bg-indigo-700 transition-colors cursor-pointer">
                Sign in to add yours
              </button>
            </SignInButton>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20">
        <h2 className="mb-6 text-center text-xl font-semibold text-gray-800">
          Latest Recommendations
        </h2>

        {latestRecs === undefined ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
          </div>
        ) : latestRecs.length === 0 ? (
          <p className="text-center text-gray-400">
            No recommendations yet. Be the first!
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latestRecs.map((rec) => (
              <div
                key={rec._id}
                className="relative rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                {rec.isStaffPick && (
                  <div className="absolute -top-2 -right-2 rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-amber-900 shadow">
                    Staff Pick
                  </div>
                )}
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="font-semibold">{rec.title}</h3>
                  <span className="shrink-0 rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-600">
                    {rec.genre}
                  </span>
                </div>
                <p className="mb-2 text-sm text-gray-600 leading-relaxed">
                  {rec.blurb}
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <img
                    src={rec.userImageUrl}
                    alt={rec.userName}
                    className="h-5 w-5 rounded-full"
                  />
                  <span>{rec.userName}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
