# World Bank - Quick Start Guide

## 🚀 Quick Setup (5 Minutes)

### Step 1: Start MySQL Database
```bash
# Make sure MySQL is running
mysql -u root -p
CREATE DATABASE worldbank;
exit;
```

### Step 2: Start Backend
```bash
cd backend
./mvnw spring-boot:run -Dspring-boot.run.profiles=worldbank
```
✅ Backend running on http://localhost:8081

### Step 3: Start Frontend
```bash
cd "btrs-frontend (3)/btrs-frontend"
npm start
```
✅ Frontend running on http://localhost:3000

## 🎯 Test the Application

### 1. Register a New Account
- Go to http://localhost:3000
- Click "Open Account"
- Fill in the registration form
- You'll get a default account with ₹10,000 balance

### 2. Login
- Use your username and password
- You'll be redirected to the dashboard

### 3. Try Features

#### Fund Transfer
1. Go to "Transfer" from navigation
2. Select your account
3. Enter beneficiary details
4. Enter amount and transfer

#### Bill Payment
1. Go to "Bill Payment"
2. Select bill type (Electricity, Mobile, etc.)
3. Enter service provider and consumer number
4. Pay bill

#### Apply for Loan
1. Go to "Loans"
2. Click "Apply for Loan"
3. Select loan type
4. Enter amount and tenure
5. See EMI calculation
6. Submit application

#### Request Card
1. Go to "Cards"
2. Click "Request New Card"
3. Select card type (Debit/Credit)
4. Submit request
5. View your card details

#### View Statements
1. Go to "Statements"
2. Select account
3. View all transactions
4. See transaction summary

#### Manage Beneficiaries
1. Go to "Beneficiaries"
2. Click "Add Beneficiary"
3. Enter beneficiary details
4. Use for quick transfers

## 📱 Sample Test Data

### Test User 1
```
Username: john_doe
Password: password123
Email: john@example.com
Full Name: John Doe
Phone: 9876543210
```

### Test User 2
```
Username: jane_smith
Password: password123
Email: jane@example.com
Full Name: Jane Smith
Phone: 9876543211
```

### Test Transfer
```
From Account: Your account number (shown on dashboard)
To Account: WB1234567890 (any valid format)
Amount: 1000
Type: NEFT
```

### Test Bill Payment
```
Bill Type: ELECTRICITY
Service Provider: BSES
Consumer Number: 1234567890
Amount: 500
```

### Test Loan Application
```
Loan Type: PERSONAL
Amount: 100000
Tenure: 24 months
Interest Rate: 10.5%
Purpose: Home renovation
```

## 🎨 Features to Explore

### Dashboard
- View account balance
- See recent transactions
- Quick action buttons
- Account summary

### Transfer Money
- NEFT (National Electronic Funds Transfer)
- RTGS (Real Time Gross Settlement)
- IMPS (Immediate Payment Service)
- UPI (Unified Payments Interface)

### Pay Bills
- Electricity
- Water
- Gas
- Mobile Recharge
- DTH Recharge
- Broadband
- Insurance Premium

### Loans
- Personal Loan (10.5% interest)
- Home Loan (8.5% interest)
- Car Loan (9.0% interest)
- Education Loan (7.5% interest)

### Cards
- Debit Cards
- Credit Cards (₹1,00,000 limit)
- View card details
- Block/Unblock cards

## 🔧 Troubleshooting

### Backend Not Starting
```bash
# Check if port 8081 is free
lsof -i :8081

# Check MySQL connection
mysql -u root -p -e "SHOW DATABASES;"
```

### Frontend Not Starting
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### Database Connection Error
- Check MySQL is running
- Verify credentials in `application-worldbank.properties`
- Ensure database `worldbank` exists

### CORS Error
- Backend has CORS enabled for all origins
- Check backend is running on port 8081
- Check frontend is making requests to correct URL

## 📊 API Testing with cURL

### Register User
```bash
curl -X POST http://localhost:8081/api/bank/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123",
    "email": "test@example.com",
    "fullName": "Test User",
    "phoneNumber": "9876543210",
    "address": "123 Test Street"
  }'
```

### Login
```bash
curl -X POST http://localhost:8081/api/bank/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

### Get Accounts
```bash
curl http://localhost:8081/api/bank/accounts/1
```

### Transfer Money
```bash
curl -X POST http://localhost:8081/api/bank/transfer \
  -H "Content-Type: application/json" \
  -d '{
    "fromAccountNumber": "WB1234567890",
    "toAccountNumber": "WB0987654321",
    "amount": 1000,
    "transactionType": "NEFT",
    "description": "Test transfer",
    "beneficiaryName": "John Doe"
  }'
```

## 🎯 Next Steps

1. ✅ Register and login
2. ✅ Explore dashboard
3. ✅ Make a transfer
4. ✅ Pay a bill
5. ✅ Apply for a loan
6. ✅ Request a card
7. ✅ Add beneficiaries
8. ✅ View statements

## 💡 Tips

- Use Chrome DevTools to see API calls
- Check browser console for errors
- Monitor backend logs for debugging
- Use different browsers to test
- Try mobile responsive view

## 🎉 Enjoy Banking with World Bank!

For detailed documentation, see `WORLD_BANK_README.md`
