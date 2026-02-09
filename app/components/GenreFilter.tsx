"use client";

const GENRES = [
  "All",
  "Horror",
  "Action",
  "Comedy",
  "Drama",
  "Sci-Fi",
  "Romance",
  "Thriller",
  "Documentary",
  "Animation",
];

export default function GenreFilter({
  selected,
  onChange,
}: {
  selected: string;
  onChange: (genre: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {GENRES.map((genre) => (
        <button
          key={genre}
          onClick={() => onChange(genre)}
          className={`rounded-full px-3 py-1 text-sm font-medium transition-colors cursor-pointer ${
            selected === genre
              ? "bg-indigo-600 text-white"
              : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600"
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
