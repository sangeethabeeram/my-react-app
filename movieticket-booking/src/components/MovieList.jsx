import { useDispatch, useSelector } from "react-redux";
import { setMovie } from "../redux/bookingSlice";

export default function MovieList() {
  const { movies, selectedMovieId } = useSelector(s => s.booking);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Select Movie</h2>
      {movies.map(movie => (
        <button
          key={movie.id}
          onClick={() => dispatch(setMovie(movie))}
          style={{
            margin: 5,
            padding: 10,
            background: selectedMovieId === movie.id ? "orange" : "#ddd",
          }}
        >
          {movie.title}
        </button>
      ))}
    </div>
  );
}