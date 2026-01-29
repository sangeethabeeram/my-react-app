import { createSlice } from "@reduxjs/toolkit";

const rows = ["A", "B", "C", "D", "E"];
const cols = 6;


const createSeats = () =>
  rows.flatMap(row =>
    Array.from({ length: cols }, (_, i) => {
      let type = "Standard";
      let price = 100;

      if (row === "C" || row === "D") {
        type = "Premium";
        price = 150;
      }
      if (row === "E") {
        type = "VIP";
        price = 200;
      }

      return {
        id: `${row}${i + 1}`,
        row,
        number: i + 1,
        type,
        price,
        booked: false,
      };
    })
  );

const initialState = {
  movies: [
    { id: 1, title: "Avengers: Endgame", seats: createSeats() },
    { id: 2, title: "Inception", seats: createSeats() },
    { id: 3, title: "Interstellar", seats: createSeats() },
    { id: 4, title: "Joker", seats: createSeats() },
  ],
  selectedMovieId: null,
  selectedSeats: [],
  bookings: [],
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setMovie(state, action) {
      state.selectedMovieId = action.payload.id;
      state.selectedSeats = [];
    },

    toggleSeat(state, action) {
      const seatId = action.payload;
      const movie = state.movies.find(m => m.id === state.selectedMovieId);
      if (!movie) return;

      const seat = movie.seats.find(s => s.id === seatId);
      if (seat.booked) return;

      const exists = state.selectedSeats.find(s => s.id === seatId);
      if (exists) {
        state.selectedSeats = state.selectedSeats.filter(s => s.id !== seatId);
      } else {
        state.selectedSeats.push(seat);
      }
    },

    cancelSelection(state) {
      state.selectedSeats = [];
    },

    confirmBooking(state) {
      const movie = state.movies.find(m => m.id === state.selectedMovieId);
      if (!movie || state.selectedSeats.length === 0) return;

      state.selectedSeats.forEach(sel => {
        const seat = movie.seats.find(s => s.id === sel.id);
        seat.booked = true;
      });

      const total = state.selectedSeats.reduce((sum, s) => sum + s.price, 0);

      state.bookings.push({
        movie: movie.title,
        seats: state.selectedSeats.map(s => s.id),
        total,
        time: new Date().toLocaleString(),
      });

      state.selectedSeats = [];
    },
  },
});

export const {
  setMovie,
  toggleSeat,
  cancelSelection,
  confirmBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;