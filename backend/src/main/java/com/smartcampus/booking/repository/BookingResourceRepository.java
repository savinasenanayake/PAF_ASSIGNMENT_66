package com.smartcampus.booking.repository;

import com.smartcampus.booking.model.Resource;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository

public interface BookingResourceRepository extends MongoRepository<Resource, String> {

}
