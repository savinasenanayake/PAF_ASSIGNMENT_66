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
@Document(collection = "notifications")
public class Notification {
    @Id
    private String id;
    private String message;
    private String type; // TICKET, BOOKING, APPROVAL, REJECTION
    private String status; // For filtering if needed
    private LocalDateTime timestamp = LocalDateTime.now();
    private boolean read = false;
}
