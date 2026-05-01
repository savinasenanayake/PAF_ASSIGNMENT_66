package com.campus.booking.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "booking")
public class Booking {
    @Id
    private String id;
    private String userName;
    private String resourceName;
    private String startDate;
    private String endDate;
    private String startTime;
    private String endTime;
    private String status; // PENDING, APPROVED, REJECTED
    private String purpose;
    private Integer expectedAttendees;
    private LocalDateTime createdAt = LocalDateTime.now();
}
