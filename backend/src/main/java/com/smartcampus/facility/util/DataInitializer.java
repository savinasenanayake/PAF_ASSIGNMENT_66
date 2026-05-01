package com.smartcampus.facility.util;

import com.smartcampus.facility.model.Resource;
import com.smartcampus.facility.repository.ResourceRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;
import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(ResourceRepository repository) {
        return args -> {
            try {
                if (repository.count() == 0) {
                    List<Resource> resources = Arrays.asList(
                        new Resource(null, "Quantum Lecture Theatre", "LECTURE_HALL", 250, "Science Block A, Level 2", 
                            Arrays.asList("08:00-10:00", "11:00-13:00", "14:00-16:00"), "ACTIVE", 
                            "A state-of-the-art lecture theatre equipped with advanced projection systems and surround sound acoustics.",
                            "https://images.unsplash.com/photo-1541339907198-e08759dfc3ef"),
                        
                        new Resource(null, "Neural Robotics Lab", "LAB", 45, "Engineering Wing B, Room 402", 
                            Arrays.asList("09:00-12:00", "13:00-15:00", "16:00-18:00"), "ACTIVE", 
                            "High-tech research laboratory dedicated to robotics and neural network simulations.",
                            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158"),
                        
                        new Resource(null, "Executive Boardroom", "MEETING_ROOM", 12, "Admin Tower, Floor 12", 
                            Arrays.asList("09:00-10:00", "10:30-11:30", "14:00-15:30"), "ACTIVE", 
                            "Premium meeting space for administrative boards and executive sessions.",
                            "https://images.unsplash.com/photo-1431540015161-0bf868a2d407"),
                        
                        new Resource(null, "Digital Design Studio", "STUDIO", 30, "Arts Complex, Room 105", 
                            Arrays.asList("10:00-12:00", "14:00-17:00"), "ACTIVE", 
                            "Creative workspace for digital media students, equipped with high-end iMacs.",
                            "https://images.unsplash.com/photo-1497366216548-37526070297c"),
                        
                        new Resource(null, "Silicon Innovation Lab", "LAB", 40, "Innovation Hub, Ground Floor", 
                            Arrays.asList("08:30-10:30", "11:00-13:00", "15:00-17:00"), "OUT_OF_SERVICE", 
                            "Collaborative space for startup incubation. Currently undergoing upgrades.",
                            "https://images.unsplash.com/photo-1558403194-611308249627"),

                        new Resource(null, "Central Library Study Pod A", "STUDY_SPACE", 4, "Main Library, Level 3",
                            Arrays.asList("08:00-22:00"), "ACTIVE",
                            "Quiet, soundproof pod for small group study and collaboration.",
                            "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"),

                        new Resource(null, "Olympic Swimming Pool", "SPORTS", 100, "Sports Complex",
                            Arrays.asList("06:00-09:00", "17:00-21:00"), "ACTIVE",
                            "Standard Olympic-sized pool for training and recreation.",
                            "https://images.unsplash.com/photo-1519389950473-47ba0277781c"),

                        new Resource(null, "Main Auditorium", "AUDITORIUM", 1200, "Campus Square, Building C",
                            Arrays.asList("18:00-22:00"), "ACTIVE",
                            "Large auditorium for graduation ceremonies and major university events.",
                            "https://images.unsplash.com/photo-1505373633579-9d188460b0ee")
                    );
                    
                    repository.saveAll(resources);
                    System.out.println("Sample resource data initialized successfully in MongoDB!");
                }
            } catch (Exception e) {
                System.err.println("Could not seed data to MongoDB: " + e.getMessage());
            }
        };
    }
}
