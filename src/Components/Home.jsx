import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getMovies } from "../Slice/movieSlice";

export default function Home() {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list, loading, error } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(getMovies(query));
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) dispatch(getMovies(query));
  };

  return (
    <div
      style={{
        background: "#181818",
        minHeight: "100vh",
        color: "#f5f5f5",
        fontFamily: "system-ui,sans-serif",
        padding: 24,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <h1
          style={{
            color: "#fff",
            marginBottom: 16,
            letterSpacing: 1,
          }}
        >
          Movie Explorer
        </h1>
        <form onSubmit={handleSearch} style={{ display: "flex", gap: 8 }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies..."
            style={{
              padding: 10,
              borderRadius: 6,
              border: "1px solid #333",
              background: "#232323",
              color: "#f5f5f5",
              fontSize: 16,
              width: 200,
              outline: "none",
            }}
          />
          <button
            style={{
              padding: "10px 18px",
              borderRadius: 6,
              border: "none",
              background: "#fff",
              color: "#181818",
              fontWeight: 500,
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            Search
          </button>
        </form>
      </div>
      {loading && <p style={{ color: "#bbb" }}>Loading...</p>}
      {error && <p style={{ color: "#ff4d4f" }}>{error}</p>}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 20,
          justifyContent: "center",
        }}
      >
        {list.map((m) => (
          <div
            key={m.imdbID}
            style={{
              background: "#232323",
              borderRadius: 10,
              width: 170,
              boxShadow: "0 2px 8px #111",
              padding: 12,
              textAlign: "center",
              cursor: "pointer",
              border: "1px solid #222",
            }}
            onClick={() => navigate(`/movie/${m.imdbID}`)}
          >
            <img
              src={
                m.Poster !== "N/A"
                  ? m.Poster
                  : "https://via.placeholder.com/150/232323/fff?text=No+Image"
              }
              alt={m.Title}
              style={{
                width: "100%",
                borderRadius: 6,
                height: 230,
                objectFit: "cover",
                background: "#181818",
                border: "1px solid #222",
              }}
            />
            <div style={{ marginTop: 10 }}>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 15,
                  color: "#fff",
                }}
              >
                {m.Title}
              </div>
              <div style={{ color: "#bbb", fontSize: 13 }}>{m.Year}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
