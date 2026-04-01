import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Booking {
  id: string;
  userId: string;
  facilityId: string;
  facilityName: string;
  department: string;
  date: string;
  timeSlot: string;
  status: 'Active' | 'Cancelled';
  createdAt: string;
}

interface BookingContextType {
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'status' | 'createdAt'>) => Booking;
  cancelBooking: (id: string) => void;
  isSlotBooked: (facilityId: string, date: string, timeSlot: string) => boolean;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('gov_bookings');
    if (stored) setBookings(JSON.parse(stored));
  }, []);

  const saveBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    localStorage.setItem('gov_bookings', JSON.stringify(newBookings));
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'status' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      status: 'Active',
      createdAt: new Date().toISOString(),
    };
    saveBookings([...bookings, newBooking]);
    return newBooking;
  };

  const cancelBooking = (id: string) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status: 'Cancelled' as const } : b);
    saveBookings(updated);
  };

  const isSlotBooked = (facilityId: string, date: string, timeSlot: string) => {
    return bookings.some(b => 
      b.facilityId === facilityId && 
      b.date === date && 
      b.timeSlot === timeSlot && 
      b.status === 'Active'
    );
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking, cancelBooking, isSlotBooked }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBookings = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBookings must be used within BookingProvider');
  return context;
};
