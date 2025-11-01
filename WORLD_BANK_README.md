# World Bank - Full Stack Banking Application

A comprehensive banking website inspired by SBI, featuring all major banking functionalities with a modern, professional UI.

## 🏦 Features

### Frontend (React)
- **Home Page**: Services overview, promotional banners, quick links
- **User Authentication**: Login and Registration with form validation
- **Dashboard**: 
  - Account summary with balance display
  - Recent transactions
  - Quick action buttons
- **Fund Transfer**: 
  - NEFT, RTGS, IMPS, UPI support
  - Transfer to beneficiaries
  - Transaction confirmation
- **Bill Payments**: 
  - Electricity, Water, Gas, Mobile, DTH, Broadband, Insurance
  - Service provider selection
  - Payment history
- **Loans**: 
  - Personal, Home, Car, Education loans
  - EMI calculator
  - Loan application tracking
- **Cards**: 
  - Credit and Debit card management
  - Card display with details
  - Request new cards
- **Account Statements**: 
  - Transaction history with filters
  - Download statements
  - Transaction summary
- **Beneficiary Management**: 
  - Add/view beneficiaries
  - Quick transfer to saved beneficiaries

### Backend (Spring Boot)
- **Domain Models**: User, Account, Transaction, Beneficiary, Loan, Card, Bill
- **REST APIs**: Complete CRUD operations for all banking features
- **Database**: MySQL with JPA/Hibernate
- **Security**: Basic authentication (JWT-ready architecture)

## 🎨 Design Features

- **Modern UI**: Professional blue/white color scheme
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Hover effects and transitions
- **Card-based Layout**: Clean and organized interface
- **Gradient Backgrounds**: Eye-catching visual design

## 📁 Project Structure

```
/vercel/sandbox/
├── backend/
│   └── src/main/java/com/worldbank/
│       ├── entity/          # Domain models
│       │   ├── User.java
│       │   ├── Account.java
│       │   ├── Transaction.java
│       │   ├── Beneficiary.java
│       │   ├── Loan.java
│       │   ├── Card.java
│       │   └── Bill.java
│       ├── repository/      # Data access layer
│       ├── controller/      # REST controllers
│       │   └── BankingController.java
│       ├── dto/            # Data transfer objects
│       └── WorldBankApplication.java
│
└── btrs-frontend (3)/btrs-frontend/
    └── src/
        ├── bank-components/
        │   ├── BankNavbar.js
        │   └── BankProtectedRoute.js
        ├── bank-pages/
        │   ├── Home.js
        │   ├── BankLogin.js
        │   ├── BankRegister.js
        │   ├── BankDashboard.js
        │   ├── Transfer.js
        │   ├── BillPayment.js
        │   ├── Loans.js
        │   ├── Cards.js
        │   ├── Statements.js
        │   └── Beneficiaries.js
        ├── WorldBankApp.js
        ├── bank-styles.css
        └── index.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (for frontend)
- Java 17+ (for backend)
- MySQL 8.0+ (for database)
- Maven 3.6+ (for backend build)

### Backend Setup

1. **Configure Database**
   - Create MySQL database: `worldbank`
   - Update credentials in `backend/src/main/resources/application-worldbank.properties`

2. **Run Backend**
   ```bash
   cd backend
   ./mvnw spring-boot:run -Dspring-boot.run.profiles=worldbank
   ```
   Backend will run on: http://localhost:8081

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd "btrs-frontend (3)/btrs-frontend"
   npm install
   ```

2. **Run Frontend**
   ```bash
   npm start
   ```
   Frontend will run on: http://localhost:3000

3. **Build for Production**
   ```bash
   npm run build
   ```

## 🔌 API Endpoints

### Authentication
- `POST /api/bank/register` - Register new user
- `POST /api/bank/login` - User login

### Accounts
- `GET /api/bank/accounts/{userId}` - Get user accounts
- `GET /api/bank/account/{accountNumber}` - Get account details

### Transactions
- `POST /api/bank/transfer` - Fund transfer
- `GET /api/bank/transactions/{accountNumber}` - Get transactions

### Beneficiaries
- `GET /api/bank/beneficiaries/{userId}` - Get beneficiaries
- `POST /api/bank/beneficiaries` - Add beneficiary

### Loans
- `GET /api/bank/loans/{userId}` - Get user loans
- `POST /api/bank/loans` - Apply for loan

### Cards
- `GET /api/bank/cards/{accountNumber}` - Get cards
- `POST /api/bank/cards` - Request new card

### Bills
- `GET /api/bank/bills/{userId}` - Get bills
- `POST /api/bank/bills/pay` - Pay bill

## 💳 Default Account Details

When you register, a default savings account is created with:
- Initial Balance: ₹10,000
- Account Type: SAVINGS
- IFSC Code: WBKN0001234
- Branch: Main Branch

## 🎯 Key Features Implemented

### Security
- Protected routes in frontend
- User authentication
- Session management with localStorage

### User Experience
- Responsive navigation
- Loading states
- Error handling
- Success notifications
- Form validations

### Banking Operations
- Real-time balance updates
- Transaction history
- EMI calculations
- Card number generation
- Bill payment tracking

## 🛠️ Technology Stack

### Frontend
- React 18
- React Router DOM 6
- Axios
- CSS3 with Gradients and Animations

### Backend
- Spring Boot 3.5.5
- Spring Data JPA
- MySQL
- Maven

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🎨 Color Scheme

- Primary: #1e3c72 (Deep Blue)
- Secondary: #2a5298 (Royal Blue)
- Accent: #667eea (Purple Blue)
- Success: #28a745 (Green)
- Error: #dc3545 (Red)
- Warning: #ffc107 (Yellow)

## 🔐 Security Notes

**Important**: This is a demonstration application. For production use:
- Implement proper JWT authentication
- Add password encryption (BCrypt)
- Enable HTTPS
- Add rate limiting
- Implement CSRF protection
- Add input sanitization
- Use environment variables for sensitive data

## 📝 Future Enhancements

- [ ] Two-factor authentication
- [ ] Email notifications
- [ ] SMS alerts
- [ ] Fixed deposits
- [ ] Recurring deposits
- [ ] Investment options
- [ ] Insurance products
- [ ] Customer support chat
- [ ] Document upload
- [ ] KYC verification
- [ ] Mobile app

## 🤝 Contributing

This is a demonstration project. Feel free to fork and enhance!

## 📄 License

This project is for educational purposes.

## 👨‍💻 Developer Notes

### Frontend Build Status
✅ Successfully compiled (73.53 kB main bundle)

### Backend Build Status
⚠️ Requires Java 17+ to compile and run

### Database Schema
Auto-generated by Hibernate based on entity models

## 🎉 Acknowledgments

Inspired by State Bank of India (SBI) online banking interface with modern design improvements.

---

**World Bank** - Your trusted banking partner 🏦
