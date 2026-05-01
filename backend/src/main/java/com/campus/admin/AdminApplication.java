package com.campus.admin;

import com.campus.admin.model.CampusData;
import com.campus.admin.repository.CampusRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.Arrays;

@SpringBootApplication
public class AdminApplication {
    public static void main(String[] args) {
        SpringApplication.run(AdminApplication.class, args);
    }

    @Bean
    CommandLineRunner runner(CampusRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.saveAll(Arrays.asList(
                    new CampusData(null, "Library AC Repair", "The main library AC is not cooling properly.", "Maintenance", "PENDING", "High", "John Doe", "071-2345678", "Main Library", "Floor 2, Room 204", "john@campus.edu", java.time.LocalDateTime.now()),
                    new CampusData(null, "Network Outage", "Dormitory B has no Wi-Fi connectivity since morning.", "IT Support", "PENDING", "Urgent", "Jane Smith", "077-9876543", "Dormitory B", "Common Area", "jane@campus.edu", java.time.LocalDateTime.now()),
                    new CampusData(null, "New Staff Onboarding", "Set up desk and system for Dr. Smith.", "Staff", "COMPLETED", "Medium", "Robert Brown", "075-1122334", "Admin Building", "Office 102", "robert@campus.edu", java.time.LocalDateTime.now()),
                    new CampusData(null, "Curriculum Review", "Annual meeting to discuss CS curriculum.", "Academic", "COMPLETED", "Low", "Alice Wilson", "076-5544332", "Academic Block", "Conference Hall", "alice@campus.edu", java.time.LocalDateTime.now())
                ));
            }
        };
    }
}
