package com.campus.booking.controller;

import com.campus.booking.model.Booking;
import com.campus.booking.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*") // For development convenience
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;

    @GetMapping("/test")
    public String test() {
        return "Backend is running on port 8085";
    }

    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {
        System.out.println("Received booking: " + booking);
        if (booking.getStatus() == null) {
            booking.setStatus("APPROVED");
        }
        Booking saved = bookingRepository.save(booking);
        System.out.println("Saved booking: " + saved);
        return saved;
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Booking> updateBookingStatus(@PathVariable String id, @RequestBody Map<String, String> statusUpdate) {
        return bookingRepository.findById(id).map(booking -> {
            booking.setStatus(statusUpdate.get("status"));
            return ResponseEntity.ok(bookingRepository.save(booking));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Booking> updateBooking(@PathVariable String id, @RequestBody Booking bookingDetails) {
        return bookingRepository.findById(id).map(booking -> {
            booking.setUserName(bookingDetails.getUserName());
            booking.setResourceName(bookingDetails.getResourceName());
            booking.setStartDate(bookingDetails.getStartDate());
            booking.setEndDate(bookingDetails.getEndDate());
            booking.setStartTime(bookingDetails.getStartTime());
            booking.setEndTime(bookingDetails.getEndTime());
            booking.setPurpose(bookingDetails.getPurpose());
            booking.setExpectedAttendees(bookingDetails.getExpectedAttendees());
            booking.setStatus(bookingDetails.getStatus());
            return ResponseEntity.ok(bookingRepository.save(booking));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable String id) {
        if (bookingRepository.existsById(id)) {
            bookingRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/stats")
    public Map<String, Long> getStats() {
        List<Booking> bookings = bookingRepository.findAll();
        long total = bookings.size();
        long pending = bookings.stream().filter(b -> "PENDING".equalsIgnoreCase(b.getStatus())).count();
        long approved = bookings.stream().filter(b -> "APPROVED".equalsIgnoreCase(b.getStatus())).count();
        long rejected = bookings.stream().filter(b -> "REJECTED".equalsIgnoreCase(b.getStatus())).count();
        
        return Map.of(
            "total", total,
            "pending", pending,
            "approved", approved,
            "rejected", rejected
        );
    }
}
