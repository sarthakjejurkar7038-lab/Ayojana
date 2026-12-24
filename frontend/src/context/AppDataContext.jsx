
import { createContext, useContext, useState } from "react";
import { events as initialEvents } from "../data/events";

const AppDataContext = createContext();

const initialBookings = [
  {
    id: "AYO2027001",
    customerName: "Rahul Sharma",
    eventName: "Live Music Festival",
    quantity: 2,
    amount: 998,
    status: "Confirmed",
  },
  {
    id: "AYO2027002",
    customerName: "Priya Patil",
    eventName: "Technology Summit 2027",
    quantity: 1,
    amount: 999,
    status: "Pending",
  },
  {
    id: "AYO2027003",
    customerName: "Amit Deshmukh",
    eventName: "Creative Design Workshop",
    quantity: 3,
    amount: 1497,
    status: "Cancelled",
  },
];

export function AppDataProvider({ children }) {
  const [eventList, setEventList] = useState(
    initialEvents.map((event) => ({
      ...event,
      isActive: event.isActive ?? true,
    }))
  );

  const [bookings, setBookings] = useState(initialBookings);

  const toggleEventStatus = (id) => {
    setEventList((previous) =>
      previous.map((event) =>
        event.id === id
          ? { ...event, isActive: !event.isActive }
          : event
      )
    );
  };

  const updateBookingStatus = (id, status) => {
    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === id ? { ...booking, status } : booking
      )
    );
  };

  return (
    <AppDataContext.Provider
      value={{
        eventList,
        setEventList,
        bookings,
        setBookings,
        toggleEventStatus,
        updateBookingStatus,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  return useContext(AppDataContext);
}
