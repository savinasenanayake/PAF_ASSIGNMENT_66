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
@Document(collection = "CampusDB")
public class Ticket {
    @Id
    private String id;
    private String title;
    private String description;
    private String raisedBy;
    private String status; // OPEN, CLOSED
    private LocalDateTime createdAt = LocalDateTime.now();
}
