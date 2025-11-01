package com.worldbank.repository;

import com.worldbank.entity.Account;
import com.worldbank.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByFromAccountOrderByTransactionDateDesc(Account account);
    List<Transaction> findByFromAccountAndTransactionDateBetweenOrderByTransactionDateDesc(
        Account account, LocalDateTime startDate, LocalDateTime endDate);
}
