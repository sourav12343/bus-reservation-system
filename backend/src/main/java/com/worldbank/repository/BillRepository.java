package com.worldbank.repository;

import com.worldbank.entity.Bill;
import com.worldbank.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BillRepository extends JpaRepository<Bill, Long> {
    List<Bill> findByUserOrderByBillDateDesc(User user);
}
