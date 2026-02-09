"use client";

import { Id } from "../../convex/_generated/dataModel";

const GENRE_COLORS: Record<string, string> = {
  horror: "bg-red-100 text-red-700",
  action: "bg-orange-100 text-orange-700",
  comedy: "bg-yellow-100 text-yellow-700",
  drama: "bg-purple-100 text-purple-700",
  "sci-fi": "bg-blue-100 text-blue-700",
  romance: "bg-pink-100 text-pink-700",
  thriller: "bg-gray-100 text-gray-700",
  documentary: "bg-green-100 text-green-700",
  animation: "bg-teal-100 text-teal-700",
};

interface RecommendationCardProps {
  id: Id<"recommendations">;
  title: string;
  genre: string;
  link: string;
  blurb: string;
  userName: string;
  userImageUrl: string;
  isStaffPick: boolean;
  canDelete?: boolean;
  canToggleStaffPick?: boolean;
  onDelete?: (id: Id<"recommendations">) => void;
  onToggleStaffPick?: (id: Id<"recommendations">) => void;
}

export default function RecommendationCard({
  id,
  title,
  genre,
  link,
  blurb,
  userName,
  userImageUrl,
  isStaffPick,
  canDelete,
  canToggleStaffPick,
  onDelete,
  onToggleStaffPick,
}: RecommendationCardProps) {
  const genreColor = GENRE_COLORS[genre.toLowerCase()] || "bg-gray-100 text-gray-700";

  return (
    <div className="relative rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      {isStaffPick && (
        <div className="absolute -top-2 -right-2 rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-amber-900 shadow">
          Staff Pick
        </div>
      )}

      <div className="mb-3 flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold leading-snug">{title}</h3>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${genreColor}`}
        >
          {genre}
        </span>
      </div>

      <p className="mb-3 text-sm text-gray-600 leading-relaxed">{blurb}</p>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="mb-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
      >
        View link &rarr;
      </a>

      <div className="flex items-center justify-between border-t border-gray-100 pt-3">
        <div className="flex items-center gap-2">
          <img
            src={userImageUrl}
            alt={userName}
            className="h-6 w-6 rounded-full object-cover"
          />
          <span className="text-xs text-gray-500">{userName}</span>
        </div>

        <div className="flex items-center gap-2">
          {canToggleStaffPick && onToggleStaffPick && (
            <button
              onClick={() => onToggleStaffPick(id)}
              className={`rounded-md px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                isStaffPick
                  ? "bg-amber-100 text-amber-700 hover:bg-amber-200"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {isStaffPick ? "Remove Pick" : "Staff Pick"}
            </button>
          )}
          {canDelete && onDelete && (
            <button
              onClick={() => onDelete(id)}
              className="rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
