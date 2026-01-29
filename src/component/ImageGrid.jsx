function ImageGrid({ images, loading }) {
  if (loading) {
    return <p className="text-center text-gray-400 mt-10">Loading images...</p>;
  }

  if (!images || images.length === 0) {
    return <p className="text-center text-gray-500 mt-10">No images found.</p>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
      {images.map((img) => (
        <div
          key={img.id}
          className="relative rounded-2xl overflow-hidden bg-white/5 shadow-lg hover:shadow-emerald-500/20 transition cursor-pointer"
        >
          <img
            src={img.urls.small}
            alt={img.alt_description || "Unsplash image"}
            className="w-full h-40 object-cover transition-transform duration-300 hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 hover:bg-black/25 transition flex items-end rounded-2xl p-3">
            <p className="text-sm text-gray-200 opacity-0 hover:opacity-100">
              {img.user.name}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ImageGrid;
