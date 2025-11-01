package com.worldbank.repository;

import com.worldbank.entity.Beneficiary;
import com.worldbank.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BeneficiaryRepository extends JpaRepository<Beneficiary, Long> {
    List<Beneficiary> findByUserAndActiveTrue(User user);
}
