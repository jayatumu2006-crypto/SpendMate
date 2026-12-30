# SpendMate – Personal Expense Management System

**Version 1.0**

## About the Project

SpendMate is a personal expense management application developed to make it easier to track and manage daily financial transactions.

Managing daily expenses can become difficult when we don't keep track of where our money goes. The main idea behind SpendMate is to provide a simple way to record income and expenses and understand our spending habits.

Through this application, users can maintain their transaction details and view their overall financial summary in one place.

This project was developed as a practical learning experience to understand how frontend, backend, REST APIs, and databases work together in a real-world application.

## Project Objectives

- To make daily income and expense tracking simple.
- To maintain financial transaction records in one place.
- To calculate and view total income and expenses.
- To understand monthly financial summaries.
- To develop a web application using Java and Spring Boot.
- To gain practical experience in database connectivity and REST API development.

## Features

- **Transaction Management:** Add and manage financial transaction details.
- **Income Tracking:** Keep track of income transactions.
- **Expense Tracking:** Record daily expenses.
- **Dashboard Summary:** View total income and total expenses.
- **Monthly Summary:** Understand financial activity through monthly summaries.
- **Database Storage:** Store transaction information in a MySQL database.

## Technologies Used

| Technology | Purpose |
|---|---|
| Java 25 | Backend programming |
| Spring Boot | Backend application development |
| Spring Data JPA | Database operations |
| MySQL | Storing transaction details |
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Frontend functionality |
| Maven | Project dependency management |
| Eclipse IDE | Development environment |
| Postman | API testing |
| Git & GitHub | Version control and project hosting |

## Application Architecture

SpendMate follows a layered architecture to keep the application organized and easy to maintain.

**1. Frontend**

HTML, CSS, and JavaScript are used to create the user interface and interact with the backend APIs.

**2. Controller Layer**

Handles incoming HTTP requests and sends appropriate responses through REST APIs.

**3. Service Layer**

Contains the main business logic, such as processing transactions and calculating financial summaries.

**4. Repository Layer**

Uses Spring Data JPA to communicate with the MySQL database.

**5. Entity Layer**

Defines the structure of transaction data stored in the database.

**6. Database**

MySQL is used to store and manage financial transaction records.

## Database Details

- Database Name: `spendmate_db`
- Database: MySQL
- Main Entity: Transaction

The transaction entity is used to maintain the details of financial transactions.

## API Endpoints

The backend provides REST APIs for transaction management and dashboard operations.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/transactions` | Retrieve transactions |
| POST | `/api/transactions` | Add a new transaction |
| PUT | `/api/transactions/{id}` | Update a transaction |
| DELETE | `/api/transactions/{id}` | Delete a transaction |
| GET | `/api/dashboard/summary` | Retrieve dashboard summary |

## How to Run the Project

### Prerequisites

- Java JDK 25
- MySQL 8
- Eclipse IDE
- Maven

### Backend Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/jayatumu2006-crypto/SpendMate.git
   ```

2. Open the backend project in Eclipse IDE.
3. Create a MySQL database named `spendmate_db`.
4. Configure the database username and password in `application.properties`.
5. Run the main Spring Boot application class.
6. The backend application will start on port `8080`.

### Frontend Setup

1. Open the frontend project folder.
2. Open `index.html` in your browser.
3. Make sure the Spring Boot backend is running.
4. Use the application through the browser.

## Challenges and Learning Outcomes

While developing SpendMate, I got practical experience in:

- Understanding how a Spring Boot application works.
- Creating REST APIs and handling HTTP requests.
- Connecting a Java application with a MySQL database.
- Organizing code using controller, service, repository, and entity layers.
- Working with frontend and backend communication.
- Testing APIs using Postman.
- Managing project code using Git and GitHub.

## Future Enhancements – Version 2.0

In Version 1.0, I focused on building the basic expense management features and understanding how the frontend, backend, and database work together.

In the next version, I plan to improve SpendMate by adding more useful features that help users manage their finances in a better way.

### 1. User Registration and Login

- Allow users to create their own accounts.
- Provide secure login and logout functionality.
- Store passwords securely.
- Allow each user to access only their own transactions.

### 2. Budget Management

- Set monthly budgets for different expense categories.
- Add, update, and delete budgets.
- Calculate the amount spent from each budget.
- Display the remaining budget.
- Show an alert when expenses exceed the budget.

### 3. Monthly Expense Analytics

- View monthly income and expenses.
- Compare financial activities across different months.
- Display income and expenses using simple bar charts.
- Calculate and display monthly savings.

### 4. Search and Filter

- Search transactions by category.
- Filter transactions by income or expense.
- Filter transactions based on a selected date range.
- Find specific transactions easily.

### 5. Category-wise Expense Analysis

- Organize expenses into categories such as Food, Travel, Shopping, and Others.
- Calculate total expenses for each category.
- Display the percentage of spending in each category.
- Understand where most of the money is being spent.

These features are planned for Version 2.0 to make SpendMate a more useful and complete personal expense management application.

## Author

**Tumu Jayasri**

B.Tech – Computer Science and Engineering

GitHub: [jayatumu2006-crypto](https://github.com/jayatumu2006-crypto)

---

**SpendMate – Personal Expense Management System**

*Version 1.0*
