package com.smartcampus.booking.repository;

import com.smartcampus.booking.model.Resource;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ResourceRepository extends MongoRepository<Resource, String> {
}
