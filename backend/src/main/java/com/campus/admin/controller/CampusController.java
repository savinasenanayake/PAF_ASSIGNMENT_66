package com.campus.admin.controller;

import com.campus.admin.model.CampusData;
import com.campus.admin.repository.CampusRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/campus")
@CrossOrigin(origins = "*")
public class CampusController {

    @Autowired
    private CampusRepository repository;

    @GetMapping
    public List<CampusData> getAllData() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CampusData> getDataById(@PathVariable String id) {
        Optional<CampusData> data = repository.findById(id);
        return data.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public CampusData createData(@RequestBody CampusData data) {
        return repository.save(data);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CampusData> updateData(@PathVariable String id, @RequestBody CampusData details) {
        return repository.findById(id).map(data -> {
            data.setTitle(details.getTitle());
            data.setDescription(details.getDescription());
            data.setCategory(details.getCategory());
            data.setStatus(details.getStatus());
            data.setPriority(details.getPriority());
            data.setRequesterName(details.getRequesterName());
            data.setContact(details.getContact());
            data.setLocation(details.getLocation());
            data.setResourceRoom(details.getResourceRoom());
            data.setEmail(details.getEmail());
            return ResponseEntity.ok(repository.save(data));
        }).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteData(@PathVariable String id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        List<CampusData> all = repository.findAll();
        long total = all.size();
        long pending = all.stream().filter(d -> "PENDING".equalsIgnoreCase(d.getStatus())).count();
        long completed = all.stream().filter(d -> "COMPLETED".equalsIgnoreCase(d.getStatus())).count();
        
        return ResponseEntity.ok(new java.util.HashMap<String, Long>() {{
            put("total", total);
            put("pending", pending);
            put("completed", completed);
        }});
    }
}
