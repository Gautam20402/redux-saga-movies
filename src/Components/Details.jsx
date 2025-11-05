import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieDetails } from "../Slice/detailsSlice";

export default function Details() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { movie, loading, error } = useSelector((state) => state.details);

  useEffect(() => {
    dispatch(getMovieDetails(id));
  }, [dispatch, id]);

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
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: 24,
          padding: "8px 16px",
          borderRadius: 6,
          border: "none",
          background: "#232323",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Back
      </button>
      {loading && <p style={{ color: "#bbb" }}>Loading...</p>}
      {error && <p style={{ color: "#ff4d4f" }}>{error}</p>}
      {movie && (
        <div
          style={{
            background: "#232323",
            borderRadius: 10,
            padding: 24,
            maxWidth: 400,
            margin: "auto",
            boxShadow: "0 2px 8px #111",
            textAlign: "center",
            border: "1px solid #222",
          }}
        >
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/150/232323/fff?text=No+Image"
            }
            alt={movie.Title}
            style={{
              width: "200px",
              borderRadius: 8,
              marginBottom: 16,
              border: "1px solid #222",
            }}
          />
          <h2 style={{ color: "#fff", marginBottom: 8 }}>{movie.Title}</h2>
          <p style={{ color: "#bbb", margin: 0 }}>
            {movie.Year} • {movie.Genre}
          </p>
          <p style={{ color: "#bbb", margin: "8px 0" }}>
            <b>Director:</b> {movie.Director}
          </p>
          <p style={{ color: "#bbb", margin: "8px 0" }}>
            <b>Runtime:</b> {movie.Runtime}
          </p>
          <p style={{ color: "#bbb", margin: "8px 0" }}>
            <b>Rating:</b> {movie.imdbRating}
          </p>
          <p style={{ color: "#ccc", marginTop: 16 }}>{movie.Plot}</p>
        </div>
      )}
    </div>
  );
}
