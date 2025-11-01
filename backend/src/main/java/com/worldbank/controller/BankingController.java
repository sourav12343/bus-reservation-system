package com.worldbank.controller;

import com.worldbank.dto.LoginRequest;
import com.worldbank.dto.RegisterRequest;
import com.worldbank.dto.TransferRequest;
import com.worldbank.entity.*;
import com.worldbank.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/bank")
@CrossOrigin(origins = "*")
public class BankingController {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private AccountRepository accountRepository;
    
    @Autowired
    private TransactionRepository transactionRepository;
    
    @Autowired
    private BeneficiaryRepository beneficiaryRepository;
    
    @Autowired
    private LoanRepository loanRepository;
    
    @Autowired
    private CardRepository cardRepository;
    
    @Autowired
    private BillRepository billRepository;
    
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Username already exists"));
        }
        
        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email already exists"));
        }
        
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword());
        user.setEmail(request.getEmail());
        user.setFullName(request.getFullName());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setAddress(request.getAddress());
        user.setRoles(new HashSet<>(Arrays.asList("USER")));
        
        User savedUser = userRepository.save(user);
        
        // Create default account
        Account account = new Account();
        account.setAccountNumber("WB" + System.currentTimeMillis());
        account.setUser(savedUser);
        account.setAccountType("SAVINGS");
        account.setBalance(new BigDecimal("10000.00"));
        account.setIfscCode("WBKN0001234");
        account.setBranchName("Main Branch");
        accountRepository.save(account);
        
        return ResponseEntity.ok(Map.of(
            "message", "Registration successful",
            "userId", savedUser.getId(),
            "accountNumber", account.getAccountNumber()
        ));
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        Optional<User> userOpt = userRepository.findByUsername(request.getUsername());
        
        if (userOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid credentials"));
        }
        
        User user = userOpt.get();
        if (!user.getPassword().equals(request.getPassword())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid credentials"));
        }
        
        List<Account> accounts = accountRepository.findByUser(user);
        
        return ResponseEntity.ok(Map.of(
            "message", "Login successful",
            "userId", user.getId(),
            "username", user.getUsername(),
            "fullName", user.getFullName(),
            "accounts", accounts
        ));
    }
    
    @GetMapping("/accounts/{userId}")
    public ResponseEntity<?> getAccounts(@PathVariable Long userId) {
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "User not found"));
        }
        
        List<Account> accounts = accountRepository.findByUser(userOpt.get());
        return ResponseEntity.ok(accounts);
    }
    
    @GetMapping("/account/{accountNumber}")
    public ResponseEntity<?> getAccountDetails(@PathVariable String accountNumber) {
        Optional<Account> accountOpt = accountRepository.findByAccountNumber(accountNumber);
        if (accountOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Account not found"));
        }
        
        return ResponseEntity.ok(accountOpt.get());
    }
    
    @PostMapping("/transfer")
    public ResponseEntity<?> transfer(@RequestBody TransferRequest request) {
        Optional<Account> fromAccountOpt = accountRepository.findByAccountNumber(request.getFromAccountNumber());
        
        if (fromAccountOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Source account not found"));
        }
        
        Account fromAccount = fromAccountOpt.get();
        
        if (fromAccount.getBalance().compareTo(request.getAmount()) < 0) {
            return ResponseEntity.badRequest().body(Map.of("message", "Insufficient balance"));
        }
        
        // Deduct from source account
        fromAccount.setBalance(fromAccount.getBalance().subtract(request.getAmount()));
        accountRepository.save(fromAccount);
        
        // Create transaction
        Transaction transaction = new Transaction();
        transaction.setTransactionId("TXN" + System.currentTimeMillis());
        transaction.setFromAccount(fromAccount);
        transaction.setToAccountNumber(request.getToAccountNumber());
        transaction.setAmount(request.getAmount());
        transaction.setTransactionType(request.getTransactionType());
        transaction.setStatus("SUCCESS");
        transaction.setDescription(request.getDescription());
        transaction.setBeneficiaryName(request.getBeneficiaryName());
        transaction.setTransactionDate(LocalDateTime.now());
        
        Transaction savedTransaction = transactionRepository.save(transaction);
        
        return ResponseEntity.ok(Map.of(
            "message", "Transfer successful",
            "transactionId", savedTransaction.getTransactionId(),
            "newBalance", fromAccount.getBalance()
        ));
    }
    
    @GetMapping("/transactions/{accountNumber}")
    public ResponseEntity<?> getTransactions(@PathVariable String accountNumber) {
        Optional<Account> accountOpt = accountRepository.findByAccountNumber(accountNumber);
        if (accountOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Account not found"));
        }
        
        List<Transaction> transactions = transactionRepository.findByFromAccountOrderByTransactionDateDesc(accountOpt.get());
        return ResponseEntity.ok(transactions);
    }
    
    @GetMapping("/beneficiaries/{userId}")
    public ResponseEntity<?> getBeneficiaries(@PathVariable Long userId) {
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "User not found"));
        }
        
        List<Beneficiary> beneficiaries = beneficiaryRepository.findByUserAndActiveTrue(userOpt.get());
        return ResponseEntity.ok(beneficiaries);
    }
    
    @PostMapping("/beneficiaries")
    public ResponseEntity<?> addBeneficiary(@RequestBody Beneficiary beneficiary) {
        Beneficiary saved = beneficiaryRepository.save(beneficiary);
        return ResponseEntity.ok(Map.of("message", "Beneficiary added successfully", "beneficiary", saved));
    }
    
    @GetMapping("/loans/{userId}")
    public ResponseEntity<?> getLoans(@PathVariable Long userId) {
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "User not found"));
        }
        
        List<Loan> loans = loanRepository.findByUser(userOpt.get());
        return ResponseEntity.ok(loans);
    }
    
    @PostMapping("/loans")
    public ResponseEntity<?> applyLoan(@RequestBody Loan loan) {
        loan.setLoanNumber("LN" + System.currentTimeMillis());
        loan.setStatus("PENDING");
        loan.setOutstandingAmount(loan.getLoanAmount());
        Loan saved = loanRepository.save(loan);
        return ResponseEntity.ok(Map.of("message", "Loan application submitted", "loan", saved));
    }
    
    @GetMapping("/cards/{accountNumber}")
    public ResponseEntity<?> getCards(@PathVariable String accountNumber) {
        Optional<Account> accountOpt = accountRepository.findByAccountNumber(accountNumber);
        if (accountOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Account not found"));
        }
        
        List<Card> cards = cardRepository.findByAccount(accountOpt.get());
        return ResponseEntity.ok(cards);
    }
    
    @PostMapping("/cards")
    public ResponseEntity<?> requestCard(@RequestBody Card card) {
        card.setCardNumber("4532" + (long)(Math.random() * 1000000000000L));
        card.setCvv(String.format("%03d", (int)(Math.random() * 1000)));
        card.setExpiryDate(LocalDate.now().plusYears(5));
        Card saved = cardRepository.save(card);
        return ResponseEntity.ok(Map.of("message", "Card request submitted", "card", saved));
    }
    
    @GetMapping("/bills/{userId}")
    public ResponseEntity<?> getBills(@PathVariable Long userId) {
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "User not found"));
        }
        
        List<Bill> bills = billRepository.findByUserOrderByBillDateDesc(userOpt.get());
        return ResponseEntity.ok(bills);
    }
    
    @PostMapping("/bills/pay")
    public ResponseEntity<?> payBill(@RequestBody Bill bill) {
        bill.setBillNumber("BILL" + System.currentTimeMillis());
        bill.setStatus("PAID");
        bill.setTransactionId("TXN" + System.currentTimeMillis());
        bill.setPaymentDate(LocalDateTime.now());
        Bill saved = billRepository.save(bill);
        return ResponseEntity.ok(Map.of("message", "Bill paid successfully", "bill", saved));
    }
}
