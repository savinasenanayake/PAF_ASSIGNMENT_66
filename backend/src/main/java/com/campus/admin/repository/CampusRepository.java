package com.campus.admin.repository;

import com.campus.admin.model.CampusData;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CampusRepository extends MongoRepository<CampusData, String> {
}
