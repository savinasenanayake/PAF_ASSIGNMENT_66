package com.smartcampus.facility.service;

import com.smartcampus.facility.model.Resource;
import com.smartcampus.facility.repository.ResourceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ResourceService {

    @Autowired
    private ResourceRepository resourceRepository;

    private static final List<Resource> MOCK_RESOURCES = Arrays.asList(
        new Resource("1", "Quantum Lecture Theatre", "LECTURE_HALL", 250, "Science Block A, Level 2", 
            Arrays.asList("08:00-10:00", "11:00-13:00", "14:00-16:00"), "ACTIVE", 
            "A state-of-the-art lecture theatre equipped with advanced projection systems and surround sound acoustics.",
            "https://images.unsplash.com/photo-1541339907198-e08759dfc3ef"),
        
        new Resource("2", "Neural Robotics Lab", "LAB", 45, "Engineering Wing B, Room 402", 
            Arrays.asList("09:00-12:00", "13:00-15:00", "16:00-18:00"), "ACTIVE", 
            "High-tech research laboratory dedicated to robotics and neural network simulations.",
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158"),
        
        new Resource("3", "Executive Boardroom", "MEETING_ROOM", 12, "Admin Tower, Floor 12", 
            Arrays.asList("09:00-10:00", "10:30-11:30", "14:00-15:30"), "ACTIVE", 
            "Premium meeting space for administrative boards and executive sessions.",
            "https://images.unsplash.com/photo-1431540015161-0bf868a2d407"),
        
        new Resource("4", "Digital Design Studio", "STUDIO", 30, "Arts Complex, Room 105", 
            Arrays.asList("10:00-12:00", "14:00-17:00"), "ACTIVE", 
            "Creative workspace for digital media students, equipped with high-end iMacs.",
            "https://images.unsplash.com/photo-1497366216548-37526070297c"),
        
        new Resource("5", "Silicon Innovation Lab", "LAB", 40, "Innovation Hub, Ground Floor", 
            Arrays.asList("08:30-10:30", "11:00-13:00", "15:00-17:00"), "OUT_OF_SERVICE", 
            "Collaborative space for startup incubation. Currently undergoing upgrades.",
            "https://images.unsplash.com/photo-1558403194-611308249627")
    );

    public List<Resource> getAllResources() {
        try {
            List<Resource> dbResources = resourceRepository.findAll();
            List<Resource> result = dbResources.isEmpty() ? MOCK_RESOURCES : dbResources;
            System.out.println("Fetched " + result.size() + " resources from " + (dbResources.isEmpty() ? "MOCK" : "DB"));
            return result;
        } catch (Exception e) {
            System.err.println("Database connection failed, returning mock data");
            return MOCK_RESOURCES;
        }
    }

    public Optional<Resource> getResourceById(String id) {
        try {
            Optional<Resource> res = resourceRepository.findById(id);
            if (res.isPresent()) return res;
            return MOCK_RESOURCES.stream().filter(r -> r.getId().equals(id)).findFirst();
        } catch (Exception e) {
            return MOCK_RESOURCES.stream().filter(r -> r.getId().equals(id)).findFirst();
        }
    }

    public Resource createResource(Resource resource) {
        return resourceRepository.save(resource);
    }

    public Resource updateResource(String id, Resource resourceDetails) {
        Resource resource = resourceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resource not found"));
        
        resource.setName(resourceDetails.getName());
        resource.setType(resourceDetails.getType());
        resource.setCapacity(resourceDetails.getCapacity());
        resource.setLocation(resourceDetails.getLocation());
        resource.setStatus(resourceDetails.getStatus());
        resource.setDescription(resourceDetails.getDescription());
        resource.setImageUrl(resourceDetails.getImageUrl());
        
        return resourceRepository.save(resource);
    }

    public void deleteResource(String id) {
        resourceRepository.deleteById(id);
    }

    public List<Resource> searchResources(String type, Integer minCapacity, String location) {
        List<Resource> source = getAllResources();
        return source.stream()
                .filter(r -> (type == null || type.isEmpty() || r.getType().equalsIgnoreCase(type)))
                .filter(r -> (minCapacity == null || r.getCapacity() >= minCapacity))
                .filter(r -> (location == null || location.isEmpty() || r.getLocation().toLowerCase().contains(location.toLowerCase())))
                .collect(Collectors.toList());
    }
}
