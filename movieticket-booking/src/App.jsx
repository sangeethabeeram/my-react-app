import React, { useState } from "react";
import "./App.css";

function App() {
  const movies = ["Avengers", "Msvp", "Annaganaga oka raju", "peddi"];
  const rows = 5;
  const cols = 8;
  const seatPrice = 100; // Price per seat

  const [selectedMovie, setSelectedMovie] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);

  // Toggle seat selection
  const toggleSeat = (seatId) => {
    if (bookedSeats.includes(seatId)) return; // cannot select booked seat
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  // Book seats and show alert
  const bookSeats = () => {
    if (selectedSeats.length === 0) return;

    setBookedSeats([...bookedSeats, ...selectedSeats]);
    const totalPrice = selectedSeats.length * seatPrice;

    // 🎉 Alert message
    alert(
      ` Booking Successful!\nMovie: ${selectedMovie}\nSeats: ${selectedSeats.join(
        ", "
      )}\nTotal Price: ₹${totalPrice}`
    );

    setSelectedSeats([]); // clear selection after booking
  };

  // Cancel a booked seat
  const cancelBooking = (seatId) => {
    setBookedSeats(bookedSeats.filter((s) => s !== seatId));
  };

  const selectedTotal = selectedSeats.length * seatPrice;

  return (
    <div className="app-container">
      <h1> Movie Ticket Booking</h1>

      {/* Movie selection */}
      <h3>Select Movie</h3>
      <div className="movie-buttons">
        {movies.map((movie) => (
          <button
            key={movie}
            onClick={() => {
              setSelectedMovie(movie);
              setSelectedSeats([]);
            }}
            className={selectedMovie === movie ? "active" : ""}
          >
            {movie}
          </button>
        ))}
      </div>

      {/* Seat selection */}
      {selectedMovie && (
        <>
          <h3>Choose Seats for {selectedMovie}</h3>
          <div className="seat-grid">
            {[...Array(rows)].map((_, r) => (
              <div key={r} className="seat-row">
                {[...Array(cols)].map((_, c) => {
                  const seatId = `${r + 1}-${c + 1}`;
                  const isBooked = bookedSeats.includes(seatId);
                  const isSelected = selectedSeats.includes(seatId);
                  return (
                    <div
                      key={seatId}
                      className={`seat ${isBooked ? "booked" : ""} ${
                        isSelected ? "selected" : ""
                      }`}
                      onClick={() => toggleSeat(seatId)}
                    >
                      {seatId}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Total price */}
          {selectedSeats.length > 0 && (
            <p className="total-price">
              Total Price: ₹{selectedTotal} ({selectedSeats.length} seat
              {selectedSeats.length > 1 ? "s" : ""})
            </p>
          )}

          {/* Book button */}
          <button
            className="book-btn"
            onClick={bookSeats}
            disabled={selectedSeats.length === 0}
          >
            Book {selectedSeats.length} Seat(s)
          </button>
        </>
      )}

      {/* Booking history */}
      <h3>Booking History</h3>
      <div className="history">
        {bookedSeats.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          bookedSeats.map((seat) => (
            <div key={seat} className="history-item">
              <span>{seat}</span>
              <button
                className="cancel-btn"
                onClick={() => cancelBooking(seat)}
              >
                Cancel
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;