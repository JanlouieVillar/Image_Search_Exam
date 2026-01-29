import { useState, useRef, useEffect } from "react";
import axios from "axios";
import Header from "./component/Header";
import SearchBar from "./component/SearchBar";
import ImageGrid from "./component/ImageGrid";
import "./App.css";

const API_URL = "https://api.unsplash.com/search/photos";
const IMAGES_PER_PAGE = 24;

function App() {
  const [query, setQuery] = useState("workspace");
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!query) return;

    const fetchImages = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(API_URL, {
          params: {
            query,
            page,
            per_page: IMAGES_PER_PAGE,
          },
          headers: {
            Authorization: `Client-ID ${import.meta.env.VITE_API_KEY}`,
            "Accept-Version": "v1",
          },
        });

        setImages((prev) =>
          page === 1 ? data.results : [...prev, ...data.results],
        );
        setTotalResults(data.total);
      } catch (error) {
        console.error("Unsplash API error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [query, page]);

  const handleSearch = (searchTerm) => {
    setQuery(searchTerm.trim());
    setPage(1);
    setImages([]);
  };

  const loadMore = () => setPage((p) => p + 1);

  const moods = [
    "Workspace",
    "Minimal",
    "Office",
    "Desk setup",
    "Technology",
    "Urban",
    "Green nature",
  ];

  return (
    <div className="min-h-screen bg-[#274740] text-white px-8 py-14 max-w-9xl mx-auto">
      <Header />
      <SearchBar
        query={query}
        setQuery={setQuery}
        onSearch={handleSearch}
        moods={moods}
        inputRef={inputRef}
      />
      <ImageGrid images={images} loading={loading} />
      {images.length < totalResults && !loading && (
        <div className="flex justify-center mt-12">
          <button
            onClick={loadMore}
            className="bg-emerald-500 hover:bg-emerald-50 text-black font-semibold px-8 py-3 rounded-2xl transition"
          >
            Load More
          </button>
        </div>
      )}
      {loading && <p className="text-center text-gray-400 mt-10">Loading...</p>}
      {!loading && images.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No images found.</p>
      )}
    </div>
  );
}

export default App;
