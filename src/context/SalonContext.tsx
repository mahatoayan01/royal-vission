import React, { createContext, useContext, useEffect, useState } from 'react';
import { BookingRecord, BookingStatus, salonData, ServiceItem } from '../data/salonData';

interface SalonContextValue {
  selectedServices: ServiceItem[];
  addService: (service: ServiceItem) => void;
  removeService: (serviceId: string) => void;
  clearServices: () => void;
  isServiceSelected: (serviceId: string) => boolean;
  bookings: BookingRecord[];
  addBooking: (booking: Omit<BookingRecord, 'id' | 'createdAt'>) => BookingRecord;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  isOwnerLoggedIn: boolean;
  loginOwner: (email: string, passcode: string) => boolean;
  logoutOwner: () => void;
}

const SalonContext = createContext<SalonContextValue | undefined>(undefined);

const BOOKINGS_STORAGE_KEY = 'rv_salon_demo_bookings_v1';
const OWNER_AUTH_KEY = 'rv_salon_owner_auth_v1';

export const SalonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedServices, setSelectedServices] = useState<ServiceItem[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to sample data
    }
    return salonData.sampleBookings;
  });

  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState<boolean>(() => {
    try {
      return localStorage.getItem(OWNER_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [bookings]);

  const addService = (service: ServiceItem) => {
    setSelectedServices((prev) =>
      prev.some((item) => item.id === service.id) ? prev : [...prev, service]
    );
  };

  const removeService = (serviceId: string) => {
    setSelectedServices((prev) => prev.filter((item) => item.id !== serviceId));
  };

  const clearServices = () => {
    setSelectedServices([]);
  };

  const isServiceSelected = (serviceId: string) =>
    selectedServices.some((item) => item.id === serviceId);

  const addBooking = (bookingInput: Omit<BookingRecord, 'id' | 'createdAt'>): BookingRecord => {
    const nextNumber = 1045 + bookings.length;
    const newBooking: BookingRecord = {
      ...bookingInput,
      id: `RV-${nextNumber}`,
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((booking) => (booking.id === id ? { ...booking, status } : booking))
    );
  };

  const loginOwner = (email: string, passcode: string): boolean => {
    const valid =
      email.trim().toLowerCase() === salonData.ownerDemoAuth.email.toLowerCase() &&
      passcode === salonData.ownerDemoAuth.passcode;
    if (valid) {
      setIsOwnerLoggedIn(true);
      try {
        localStorage.setItem(OWNER_AUTH_KEY, 'true');
      } catch {
        // Ignore
      }
    }
    return valid;
  };

  const logoutOwner = () => {
    setIsOwnerLoggedIn(false);
    try {
      localStorage.removeItem(OWNER_AUTH_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <SalonContext.Provider
      value={{
        selectedServices,
        addService,
        removeService,
        clearServices,
        isServiceSelected,
        bookings,
        addBooking,
        updateBookingStatus,
        isOwnerLoggedIn,
        loginOwner,
        logoutOwner,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
};

export const useSalon = (): SalonContextValue => {
  const ctx = useContext(SalonContext);
  if (!ctx) {
    throw new Error('useSalon must be used within SalonProvider');
  }
  return ctx;
};
