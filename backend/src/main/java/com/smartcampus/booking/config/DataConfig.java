package com.smartcampus.booking.config;

import com.smartcampus.booking.model.Booking;
import com.smartcampus.booking.model.BookingStatus;
import com.smartcampus.booking.model.Resource;
import com.smartcampus.booking.repository.BookingRepository;
import com.smartcampus.booking.repository.BookingResourceRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;
import java.util.List;

@Configuration
public class DataConfig {

    @Bean
    CommandLineRunner commandLineRunner(BookingResourceRepository resourceRepository, BookingRepository bookingRepository) {
        return args -> {
            if (resourceRepository.count() == 0) {
                Resource r1 = new Resource("1", "Main Auditorium", "ROOM", 500, "Block A, 1st Floor", "State-of-the-art auditorium.", "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=1000");
                Resource r2 = new Resource("2", "Advanced Robotics Lab", "LAB", 30, "Science Plaza, Ground Floor", "Latest robotic arms.", "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1000");
                Resource r3 = new Resource("3", "Conference Suite 402", "ROOM", 12, "Business Center, 4th Floor", "Modern conference room.", "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=1000");
                Resource r4 = new Resource("4", "Portable Projector P-05", "EQUIPMENT", 1, "IT Helpdesk", "4K Laser projector.", "https://images.unsplash.com/photo-1535016120720-40c646be8958?auto=format&fit=crop&q=80&w=1000");
                
                resourceRepository.saveAll(List.of(r1, r2, r3, r4));
                System.out.println("Seeded initial resources into MongoDB");
            }

            // Clear existing bookings and re-seed with correct userId for frontend
            bookingRepository.deleteAll();
            
            Booking b1 = new Booking(
                    null,
                    "1", "Main Auditorium",
                    "user123", "Mihiranga",
                    LocalDateTime.now().plusDays(2).withHour(10).withMinute(0),
                    LocalDateTime.now().plusDays(2).withHour(13).withMinute(0),
                    "Tech Symposium 2026",
                    250,
                    BookingStatus.APPROVED,
                    null
            );

            Booking b2 = new Booking(
                    null,
                    "2", "Advanced Robotics Lab",
                    "user123", "Mihiranga",
                    LocalDateTime.now().plusDays(1).withHour(14).withMinute(0),
                    LocalDateTime.now().plusDays(1).withHour(17).withMinute(0),
                    "AI Workshop",
                    20,
                    BookingStatus.PENDING,
                    null
            );

            Booking b3 = new Booking(
                    null,
                    "3", "Conference Suite 402",
                    "user123", "Mihiranga",
                    LocalDateTime.now().minusDays(1).withHour(9).withMinute(0),
                    LocalDateTime.now().minusDays(1).withHour(11).withMinute(0),
                    "Department Meeting",
                    10,
                    BookingStatus.APPROVED,
                    null
            );

            bookingRepository.saveAll(List.of(b1, b2, b3));
            System.out.println("Re-seeded bookings for user123");
        };
    }
}
