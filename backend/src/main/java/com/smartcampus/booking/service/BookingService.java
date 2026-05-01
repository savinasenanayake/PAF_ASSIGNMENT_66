package com.smartcampus.booking.service;

import com.smartcampus.booking.model.Booking;
import com.smartcampus.booking.model.BookingStatus;
import com.smartcampus.booking.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    public Booking createBooking(Booking booking) {
        // Check for conflicts
        List<Booking> conflicts = bookingRepository.findOverlappingBookings(
                booking.getResourceId(), booking.getStartTime(), booking.getEndTime());
        
        if (!conflicts.isEmpty()) {
            throw new RuntimeException("Resource is already booked for this time range.");
        }

        booking.setStatus(BookingStatus.PENDING);
        return bookingRepository.save(booking);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getBookingsByUser(String userId) {
        return bookingRepository.findByUserId(userId);
    }

    public Booking updateStatus(String bookingId, BookingStatus status, String reason) {
        Optional<Booking> optionalBooking = bookingRepository.findById(bookingId);
        if (optionalBooking.isPresent()) {
            Booking booking = optionalBooking.get();
            booking.setStatus(status);
            if (reason != null) {
                booking.setRejectionReason(reason);
            }
            return bookingRepository.save(booking);
        }
        throw new RuntimeException("Booking not found");
    }

    public void cancelBooking(String bookingId) {
        Optional<Booking> optionalBooking = bookingRepository.findById(bookingId);
        if (optionalBooking.isPresent()) {
            Booking booking = optionalBooking.get();
            if (booking.getStatus() == BookingStatus.APPROVED) {
                booking.setStatus(BookingStatus.CANCELLED);
                bookingRepository.save(booking);
            } else {
                throw new RuntimeException("Only approved bookings can be cancelled.");
            }
        } else {
            throw new RuntimeException("Booking not found");
        }
    }
}
