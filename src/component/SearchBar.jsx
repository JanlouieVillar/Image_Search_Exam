function SearchBar({ query, setQuery, onSearch, moods, inputRef }) {
  return (
    <section className="space-y-6 mb-14 max-w-xl">
      <div className="flex gap-4">
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search images..."
          className="flex-1 bg-[#020617] border border-gray-700 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-emerald-500 transition"
          onKeyDown={(e) => e.key === "Enter" && onSearch(query)}
        />
        <button
          onClick={() => onSearch(query)}
          className="px-8 rounded-2xl bg-emerald-500 text-black font-medium hover:bg-emerald-400 transition"
        >
          Search
        </button>
      </div>
      <div className="flex flex-wrap gap-3">
        {moods.map((mood) => (
          <button
            key={mood}
            onClick={() => onSearch(mood)}
            className="px-4 py-2 rounded-full border border-gray-700 text-sm text-gray-300 hover:bg-gray-800 transition"
          >
            {mood}
          </button>
        ))}
      </div>
    </section>
  );
}

export default SearchBar;
