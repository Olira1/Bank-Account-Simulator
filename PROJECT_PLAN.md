# Bank Account Simulator — Project Plan

## Overview

A frontend-only React.js web application that simulates a professional banking platform.
No backend, no external API, no database — all data persists via browser Local Storage.

---

## 1. Technology Stack

| Technology         | Purpose                              |
|--------------------|--------------------------------------|
| React.js + Vite    | UI framework and build tool          |
| JavaScript (JSX)   | Language                             |
| Tailwind CSS       | Styling                              |
| React Router DOM   | Client-side navigation               |
| Lucide React       | Icons                                |
| React Context API  | Global state management              |
| Local Storage      | Data persistence (no backend)        |

---

## 2. Folder Structure

```
src/
├── assets/                        # Static assets (logo, images)
├── components/
│   ├── common/                    # Shared UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Card.jsx
│   │   ├── Badge.jsx
│   │   ├── Modal.jsx
│   │   ├── Toast.jsx
│   │   └── EmptyState.jsx
│   ├── layout/                    # Layout wrappers
│   │   ├── CustomerLayout.jsx     # Sidebar + topbar for customer portal
│   │   └── AdminLayout.jsx        # Sidebar + topbar for admin portal
│   ├── dashboard/                 # Dashboard-specific widgets
│   │   ├── SummaryCard.jsx
│   │   ├── RecentTransactions.jsx
│   │   └── QuickActions.jsx
│   ├── forms/                     # Form components
│   │   ├── DepositForm.jsx
│   │   ├── WithdrawForm.jsx
│   │   └── TransferForm.jsx
│   └── tables/                    # Table components
│       ├── TransactionTable.jsx
│       └── CustomerTable.jsx
├── pages/
│   ├── public/                    # Unauthenticated pages
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   └── RegisterPage.jsx
│   ├── customer/                  # Customer portal pages
│   │   ├── CustomerDashboard.jsx
│   │   ├── DepositPage.jsx
│   │   ├── WithdrawPage.jsx
│   │   ├── TransferPage.jsx
│   │   ├── TransactionHistoryPage.jsx
│   │   └── ProfilePage.jsx
│   └── admin/                     # Admin portal pages
│       ├── AdminDashboard.jsx
│       ├── CustomersPage.jsx
│       └── TransactionsPage.jsx
├── context/
│   ├── AuthContext.jsx             # Authentication state
│   └── BankContext.jsx             # Banking operations state
├── services/
│   ├── storageService.js           # Raw Local Storage read/write helpers
│   ├── accountService.js           # Customer account business logic
│   └── transactionService.js       # Transaction business logic
├── hooks/
│   ├── useAuth.js                  # Auth context shortcut
│   └── useBank.js                  # Bank context shortcut
├── utils/
│   ├── formatters.js               # Currency, date formatters
│   ├── validators.js               # Form validation helpers
│   └── idGenerator.js              # UUID / account number generators
├── routes/
│   ├── ProtectedRoute.jsx          # Guard for customer routes
│   └── AdminRoute.jsx              # Guard for admin routes
├── App.jsx                         # Router setup
├── main.jsx                        # Entry point
└── index.css                       # Tailwind directives + global styles
```

---

## 3. Local Storage Schema

### Keys

| Key                  | Contents                        |
|----------------------|---------------------------------|
| `bank_customers`     | Array of customer objects       |
| `bank_transactions`  | Array of transaction objects    |
| `bank_admin`         | Admin credentials object        |
| `bank_current_user`  | Currently logged-in user object |

### Customer Object

```json
{
  "id": "uuid-v4",
  "accountNumber": "1000000001",
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "0912345678",
  "password": "password123",
  "balance": 0,
  "status": "active",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Transaction Object

```json
{
  "id": "txn-uuid",
  "senderAccount": "1000000001",
  "receiverAccount": null,
  "type": "deposit",
  "amount": 1000,
  "description": "Cash deposit",
  "status": "completed",
  "balanceAfter": 1000,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Admin Object

```json
{
  "email": "admin@banksimulator.com",
  "password": "admin123",
  "role": "admin"
}
```

---

## 4. Application Routes

| Path                          | Component                  | Access        |
|-------------------------------|----------------------------|---------------|
| `/`                           | LandingPage                | Public        |
| `/login`                      | LoginPage                  | Public        |
| `/register`                   | RegisterPage               | Public        |
| `/dashboard`                  | CustomerDashboard          | Customer only |
| `/deposit`                    | DepositPage                | Customer only |
| `/withdraw`                   | WithdrawPage               | Customer only |
| `/transfer`                   | TransferPage               | Customer only |
| `/transactions`               | TransactionHistoryPage     | Customer only |
| `/profile`                    | ProfilePage                | Customer only |
| `/admin`                      | AdminDashboard             | Admin only    |
| `/admin/customers`            | CustomersPage              | Admin only    |
| `/admin/transactions`         | TransactionsPage           | Admin only    |

---

## 5. Feature Specifications

### 5.1 Authentication

- **Register**: Collect full name, email, phone, password, confirm password.
  - Validate all fields, email format, password match, no duplicate email.
  - Auto-generate a unique 10-digit account number starting from `1000000001`.
  - Initialize balance to `0 ETB`.
  - Save to `bank_customers` in Local Storage.
  - Redirect to `/login`.

- **Login**: Accept account number or email + password.
  - Validate against Local Storage.
  - Set `bank_current_user` on success.
  - Check if account is active before allowing login.
  - Admin login routes to `/admin`.
  - Customer login routes to `/dashboard`.

- **Logout**: Clear `bank_current_user`, redirect to `/`.

---

### 5.2 Customer Operations

#### Deposit
- Input: positive number only.
- Reject zero and negative values.
- Add amount to customer balance.
- Record transaction (`type: "deposit"`).
- Update `bank_customers` and `bank_transactions` in Local Storage.
- Show toast success notification.

#### Withdrawal
- Input: positive number only.
- Reject values exceeding current balance.
- Deduct from customer balance.
- Record transaction (`type: "withdrawal"`).
- Update Local Storage.
- Show toast success or error notification.

#### Transfer
- Input: recipient account number, amount, optional description.
- Validate: recipient exists, not own account, sufficient funds.
- Deduct from sender balance.
- Add to recipient balance.
- Create two transaction records (one for sender, one for recipient, `type: "transfer"`).
- Update Local Storage.
- Show confirmation toast.

#### Transaction History
- Show all transactions belonging to the logged-in customer.
- Columns: ID, Type, Description, Amount, Date/Time, Status, Balance After.
- Filter by type (deposit / withdrawal / transfer).
- Search bar.
- Sort by date (newest first by default).
- Color-coded rows: green = deposit, red = withdrawal, blue = transfer.
- Empty state illustration if no transactions.

#### Profile
- Display: full name, account number, email, phone, creation date.
- Editable: full name, email, phone number, password.
- Validate before saving. Update Local Storage.

---

### 5.3 Admin Operations

#### Admin Dashboard
- Summary cards: total customers, total deposits, total withdrawals, total balance held.
- Recent transactions table (last 10 across all accounts).

#### Customer Management
- Table: name, account number, email, phone, balance, status, registration date.
- Search by name or account number.
- View customer details in a modal.
- Activate / Deactivate toggle — deactivated customers cannot perform transactions.

#### Transaction Monitoring
- Table: all transactions across all accounts.
- Filter by type, search by account number or ID.
- View-only — no balance modification.

---

## 6. UI/UX Design Guidelines

### Color Palette

| Role        | Color             | Hex       |
|-------------|-------------------|-----------|
| Primary     | Navy Blue         | `#142D4E` |
| Secondary   | Blue              | `#2563EB` |
| Accent      | Teal              | `#14B8A6` |
| Background  | Light Gray        | `#F8FAFC` |
| Text        | Dark Navy         | `#0F172A` |
| Success     | Green             | `#16A34A` |
| Error       | Red               | `#DC2626` |
| Warning     | Amber             | `#D97706` |

### Layout

- **Customer portal**: Fixed sidebar (collapsible on mobile) + top bar + content area.
- **Admin portal**: Similar layout with distinct visual identity (darker header).
- Cards: rounded corners (`rounded-xl`), subtle shadow (`shadow-sm`).
- Tables: striped rows, hover highlight.
- Responsive breakpoints: mobile (<768px), tablet (768–1024px), desktop (>1024px).

### Interactions

- Toast notifications (top-right, auto-dismiss after 3 seconds).
- Confirmation modal for destructive actions (e.g., large withdrawals).
- Loading spinners on form submit buttons.
- Form validation errors shown inline below each field.
- Hover transitions on sidebar links and buttons (`transition-colors duration-200`).

---

## 7. Demo Data

Seed the following on first load (if `bank_customers` is empty):

**Admin**
- Email: `admin@banksimulator.com`
- Password: `admin123`

**Demo Customer 1**
- Name: Abebe Girma
- Email: `abebe@example.com`
- Phone: `0911111111`
- Password: `password123`
- Account: `1000000001`
- Balance: `5000 ETB`

**Demo Customer 2**
- Name: Sara Tadesse
- Email: `sara@example.com`
- Phone: `0922222222`
- Password: `password123`
- Account: `1000000002`
- Balance: `12000 ETB`

**Demo Transactions**: Include a few sample deposits, withdrawals, and a transfer so the history page is not empty on first run.

A **Reset Demo Data** button will be available in the admin dashboard footer.

---

## 8. Development Phases

### Phase 1 — Project Setup
- [ ] Scaffold React + Vite project
- [ ] Install Tailwind CSS, React Router DOM, Lucide React
- [ ] Configure `tailwind.config.js` with custom color palette
- [ ] Set up folder structure
- [ ] Create Local Storage utilities in `storageService.js`
- [ ] Seed demo data logic

### Phase 2 — UI Development (Structure & Layout)
- [ ] Landing page
- [ ] Login page
- [ ] Registration page
- [ ] Customer layout (sidebar + topbar)
- [ ] Admin layout (sidebar + topbar)
- [ ] All customer portal pages (empty shells)
- [ ] All admin portal pages (empty shells)
- [ ] Responsive sidebar (mobile hamburger menu)

### Phase 3 — Business Logic
- [ ] Auth context (register, login, logout, session persistence)
- [ ] Bank context (deposit, withdraw, transfer)
- [ ] Protected route guards
- [ ] Deposit functionality + transaction recording
- [ ] Withdrawal functionality + transaction recording
- [ ] Transfer functionality + dual transaction recording
- [ ] Transaction history with filters and search
- [ ] Profile update (name, email, phone, password)
- [ ] Admin: customer listing + activate/deactivate
- [ ] Admin: transaction monitoring

### Phase 4 — Polish & Testing
- [x] Toast notification system — unique IDs, 4.5s auto-dismiss, 4 variants, aria-live
- [x] Form validation messages — inline per-field errors on all forms
- [x] Empty states — all tables have EmptyState component with icons
- [x] Loading states on buttons — Loader2 spinner via Button component
- [x] Responsive design — mobile sidebar with backdrop, sticky topbar, responsive grids
- [x] Full customer journey: register → login → deposit → withdraw → transfer → history → logout
- [x] Admin journey: login → view customers → deactivate → view transactions → reset data → logout
- [x] Refresh persistence — session restored from localStorage on reload via AuthContext
- [x] Bug fixes:
  - Stale closure in refreshCurrentUser fixed with useRef
  - BankContext reads fresh customer from storage before every operation
  - Dashboard/History useMemo keyed on full currentUser object
  - ProfilePage form synced via useEffect when currentUser changes
  - Deactivated account blocked mid-session in BankContext
  - PublicRoute redirects already-logged-in users
  - Modal body scroll lock
  - Toast duplicate ID fix with counter
  - Zero-balance guard on withdraw page
  - Transfer page remaining balance hint + Enter key account lookup
  - Admin "View all" links use React Router Link
  - Sidebar shows live balance chip
  - ETB currency formatter with browser fallback
  - Page title fixed to "NileBridge Bank Simulator"

---

## 9. Key Constraints

- No backend, no API calls, no Firebase, no Supabase.
- No TypeScript — plain JavaScript + JSX only.
- Currency unit: **ETB (Ethiopian Birr)**.
- Account numbers are auto-incremented integers starting at `1000000001`.
- Deactivated customers are blocked from deposit, withdrawal, and transfer operations.
- No real financial data — academic simulation only.
- All buttons and forms must be fully functional — no decorative placeholders.

---

## 10. Validation Rules Summary

| Field             | Rule                                                    |
|-------------------|---------------------------------------------------------|
| Full Name         | Required, min 2 characters                             |
| Email             | Required, valid email format, unique                   |
| Phone             | Required, numeric, 10 digits                           |
| Password          | Required, min 6 characters                             |
| Confirm Password  | Must match password                                     |
| Deposit Amount    | Required, positive number, greater than 0              |
| Withdraw Amount   | Required, positive number, ≤ current balance           |
| Transfer Amount   | Required, positive number, ≤ sender balance            |
| Recipient Account | Required, must exist, must not be own account          |

---

*Plan prepared before any code is written. Implementation follows the phases above.*
