import { useSelector } from "react-redux";

const BookingHistory = () => {
  const bookings = useSelector(state => state.booking.bookings);

  return (
    <div>
      <h2>Booking History</h2>
      {bookings.map((b, i) => (
        <p key={i}>
           {b.movie} – Seats: {b.seats.join(", ")}
        </p>
      ))}
    </div>
  );
};

export default BookingHistory;