package com.smartcampus.facility.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "facility")
public class Resource {
    @Id
    private String id;

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Type is required")
    private String type; // e.g., LECTURE_HALL, LAB, MEETING_ROOM, EQUIPMENT

    @NotNull(message = "Capacity is required")
    private Integer capacity;

    @NotBlank(message = "Location is required")
    private String location;

    private List<String> availabilityWindows; // e.g., ["08:00-10:00", "14:00-16:00"]

    @NotBlank(message = "Status is required")
    private String status; // ACTIVE, OUT_OF_SERVICE

    private String description;
    private String imageUrl;
}
