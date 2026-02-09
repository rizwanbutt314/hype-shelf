"use client";

import { useUser } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { useEffect, useState } from "react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import Navbar from "../components/Navbar";
import AddRecommendationForm from "../components/AddRecommendationForm";
import GenreFilter from "../components/GenreFilter";
import RecommendationCard from "../components/RecommendationCard";
import ConfirmModal from "../components/ConfirmModal";

export default function Dashboard() {
  const { user, isLoaded } = useUser();
  const [genreFilter, setGenreFilter] = useState("All");
  const [deleteTarget, setDeleteTarget] = useState<Id<"recommendations"> | null>(null);


  const upsertUser = useMutation(api.users.upsertUser);
  const currentUser = useQuery(
    api.users.getCurrentUser,
    user ? { clerkId: user.id } : "skip"
  );
  const allRecs = useQuery(api.recommendations.getAll);
  const deleteRec = useMutation(api.recommendations.remove);
  const toggleStaffPick = useMutation(api.recommendations.toggleStaffPick);

  useEffect(() => {
    if (user) {
      upsertUser({
        clerkId: user.id,
        name: user.fullName || user.username || "Anonymous",
        imageUrl: user.imageUrl,
      });
    }
  }, [user, upsertUser]);

  if (!isLoaded || !user || currentUser === undefined || allRecs === undefined) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex justify-center pt-32">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
        </div>
      </div>
    );
  }

  const isAdmin = currentUser?.role === "admin";

  const filteredRecs =
    genreFilter === "All"
      ? allRecs
      : allRecs.filter(
          (r) => r.genre.toLowerCase() === genreFilter.toLowerCase()
        );

  const handleDelete = (id: Id<"recommendations">) => {
    setDeleteTarget(id);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteRec({ id: deleteTarget, clerkId: user.id });
    setDeleteTarget(null);
  };

  const handleToggleStaffPick = async (id: Id<"recommendations">) => {
    await toggleStaffPick({ id, clerkId: user.id });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-500">
              {isAdmin && (
                <span className="mr-2 inline-block rounded bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-700">
                  Admin
                </span>
              )}
              Browse and share movie recommendations
            </p>
          </div>
          <AddRecommendationForm clerkId={user.id} />
        </div>
        <div className="mb-6">
          <GenreFilter selected={genreFilter} onChange={setGenreFilter} />
        </div>
        {filteredRecs.length === 0 ? (
          <p className="py-12 text-center text-gray-400">
            {genreFilter === "All"
              ? "No recommendations yet. Add the first one!"
              : `No ${genreFilter} recommendations yet.`}
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRecs.map((rec) => (
              <RecommendationCard
                key={rec._id}
                id={rec._id}
                title={rec.title}
                genre={rec.genre}
                link={rec.link}
                blurb={rec.blurb}
                userName={rec.userName}
                userImageUrl={rec.userImageUrl}
                isStaffPick={rec.isStaffPick}
                canDelete={isAdmin || rec.userId === user.id}
                canToggleStaffPick={isAdmin}
                onDelete={handleDelete}
                onToggleStaffPick={handleToggleStaffPick}
              />
            ))}
          </div>
        )}
      </main>

      <ConfirmModal
        open={deleteTarget !== null}
        title="Delete Recommendation"
        message="Are you sure you want to delete this recommendation? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
