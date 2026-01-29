import { useDispatch, useSelector } from "react-redux";
import { confirmBooking, resetPayment } from "../redux/bookingSlice";

export default function Payment() {
  const dispatch = useDispatch();
  const { selectedSeats, movies, selectedMovieId } = useSelector(
    s => s.booking
  );

  const movie = movies.find(m => m.id === selectedMovieId);
  const total = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  if (!movie || selectedSeats.length === 0) {
    return <h3>No seats selected</h3>;
  }

  return (
    <div className="payment">
      <h2>Payment Page</h2>

      <p><b>Movie:</b> {movie.title}</p>
      <p><b>Seats:</b> {selectedSeats.map(s => s.id).join(", ")}</p>
      <p><b>Total Amount:</b> ₹{total}</p>

      <h3>Select Payment Method</h3>

      <div className="payment-methods">
        <label><input type="radio" name="pay" /> UPI</label>
        <label><input type="radio" name="pay" /> Debit / Credit Card</label>
        <label><input type="radio" name="pay" /> Cash</label>
      </div>

      <button
        className="pay-btn"
        onClick={() => {
          dispatch(confirmBooking());
          alert("Payment Successful 🎉");
          dispatch(resetPayment());
        }}
      >
        Pay Now
      </button>
    </div>
  );
}