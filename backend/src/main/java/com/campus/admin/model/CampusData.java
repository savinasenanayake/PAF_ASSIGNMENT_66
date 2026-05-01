package com.campus.admin.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "CampusDB")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class CampusData {
    @Id
    private String id;
    private String title;
    private String description;
    private String category;
    private String status;
    private String priority;
    private String requesterName;
    private String contact;
    private String location;
    private String resourceRoom;
    private String email;
    private LocalDateTime createdAt = LocalDateTime.now();
}
