import { useDispatch, useSelector } from "react-redux";
import {
  toggleSeat,
  confirmBooking,
  cancelSelection,
} from "../redux/bookingSlice";

export default function SeatSelector() {
  const dispatch = useDispatch();
  const { movies, selectedMovieId, selectedSeats } = useSelector(s => s.booking);
  const movie = movies.find(m => m.id === selectedMovieId);

  if (!movie) return <p>Please select a movie</p>;

  const total = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  return (
    <div>
      <h3>{movie.title}</h3>

      <div className="seat-grid">
        {movie.seats.map(seat => (
          <div
            key={seat.id}
            onClick={() => dispatch(toggleSeat(seat.id))}
            className={`seat 
              ${seat.booked ? "booked" : ""}
              ${selectedSeats.find(s => s.id === seat.id) ? "selected" : ""}
            `}
          >
            {seat.id}
            <br />
            ₹{seat.price}
          </div>
        ))}
      </div>

      <h3>Total: ₹{total}</h3>

      <button onClick={() => dispatch(confirmBooking())}>
        Confirm Booking
      </button>

      <button onClick={() => dispatch(cancelSelection())}>
        Cancel Selection
      </button>
    </div>
  );
}