package com.smartcampus.booking.repository;

import com.smartcampus.booking.model.Booking;
import com.smartcampus.booking.model.BookingStatus;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import java.time.LocalDateTime;
import java.util.List;

public interface BookingRepository extends MongoRepository<Booking, String> {
    List<Booking> findByUserId(String userId);
    List<Booking> findByResourceIdAndStatus(String resourceId, BookingStatus status);

    @Query("{ 'resourceId': ?0, 'status': 'APPROVED', '$or': [ " +
           "{ 'startTime': { '$lt': ?2 }, 'endTime': { '$gt': ?1 } } " +
           "] }")
    List<Booking> findOverlappingBookings(String resourceId, LocalDateTime startTime, LocalDateTime endTime);
}
