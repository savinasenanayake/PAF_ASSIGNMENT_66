package com.smartcampus.booking.controller;

import com.smartcampus.booking.model.Resource;
import com.smartcampus.booking.repository.BookingResourceRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/booking-resources")
@CrossOrigin(origins = "*")
public class BookingResourceController {


    @Autowired
    private BookingResourceRepository bookingResourceRepository;

    @GetMapping
    public List<Resource> getAllResources() {
        return bookingResourceRepository.findAll();
    }

    @PostMapping
    public Resource addResource(@RequestBody Resource resource) {
        return bookingResourceRepository.save(resource);
    }

}
