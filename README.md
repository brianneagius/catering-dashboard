# Catering Dashboard

### Business Systems | Software Quality Assurance | Workflow Automation

## Project Overview

The Catering Dashboard is a business management application
designed to streamline catering operations, centralize customer
inquiries, manage quotes and deposits, confirm bookings, and
coordinate operational responsibilities.

The application incorporates structured workflows, automated
business rules, data validation, and operational safeguards
to support accurate and efficient business processes.

## Business Objectives

- Centralize catering inquiries and booking information.
- Reduce duplicate records and administrative errors.
- Track pending quotes, outstanding deposits, and payment verification status
- Establish consistent booking and payment verification requirements.
- Improve staff coordination and operational handoffs.
- Maintain accurate dashboard metrics and business records.
- Reduce missed customer follow-up opportunities.

## My Role and Contributions

I led the business requirements, workflow design, system
evaluation, quality assurance, and technical documentation
of the Catering Dashboard.

My contributions included:

- Translating operational business needs into system requirements.
- Designing structured inquiry and booking workflows.
- Establishing payment verification and booking eligibility rules.
- Defining data validation and duplicate prevention requirements.
- Evaluating application behavior against business requirements.
- Identifying defects and directing corrective actions.
- Reviewing functional and automated testing results.
- Establishing operational safeguards and workflow restrictions.
- Managing technical documentation and GitHub version history.

## Key Functionality

| Feature | Business Value |
|---|---|
| Inquiry management | Centralizes customer information |
| Booking classification | Provides visibility into booking progress |
| Duplicate detection | Prevents redundant business records |
| Deposit verification | Supports accurate payment tracking |
| Availability validation | Prevents incorrect booking confirmation |
| Follow-up prioritization | Identifies outstanding customer actions |
| Staff handoff validation | Supports operational accountability |
| Dashboard calculations | Maintains accurate business metrics |

## Business and System Integration

The Catering Dashboard is associated with the Catering Kit,
a digital product offered through the Bri Virtuals website.

The broader product delivery system incorporates:

- Stripe checkout integration
- Server-side payment verification
- Cloudflare Workers
- Secure credential management
- Conditional digital product access
- Stripe sandbox payment testing

The dashboard manages catering operations, while the website
and payment integration support digital product distribution.

## Technology Stack

| Technology | Application |
|---|---|
| HTML | Application structure |
| CSS | User interface design |
| JavaScript | Business logic and application functionality |
| Node.js | Automated test execution |
| Node.js Assert | Automated result verification |
| Node.js VM | Isolated dashboard behavior testing |
| Stripe | Payment integration and verification |
| Cloudflare Workers | Server-side product delivery integration |
| GitHub | Version control and technical documentation |

## Software Quality Assurance

The recorded automated test execution on December 19, 2026,
documented 44 passing checks.

Testing focused on application functionality, business logic,
data integrity, error handling, and operational safeguards.

### Testing Coverage

- Functional testing
- Automated assertion testing
- Required field validation
- Negative testing
- Duplicate record prevention
- Boundary value validation
- Booking eligibility verification
- Payment-related business rules
- Staff handoff validation
- Dashboard calculation accuracy
- Error handling
- Application state management
- Regression verification

## Security and Operational Controls

Business rules and validation controls were established to
support reliable application behavior.

These safeguards include:

- Required information validation
- Duplicate inquiry prevention
- Payment verification requirements
- Availability confirmation requirements
- Staff handoff restrictions
- Invalid data rejection
- Separation of testing and production environments

The broader digital product delivery system also incorporates
restricted payment verification credentials and server-side
purchase validation.

## Development Methodology

Development was guided by business requirements, operational
objectives, and iterative system evaluation.

The development process incorporated:

- Requirements analysis
- Business process design
- Application implementation
- Functional evaluation
- Defect investigation
- Corrective action
- Automated testing
- Technical documentation
- Version control
  

## Technical Skills Demonstrated

- Information systems analysis
- Business requirements analysis
- Business process automation
- Software quality assurance
- Functional and automated testing
- Systems integration
- API integration
- Data validation and integrity
- Defect investigation
- Business logic verification
- Security and workflow controls
- Technical documentation
- GitHub version control

## Repository Contents

| File | Description |
|---|---|
| [Catering desk.html](Catering%20desk.html) | Catering Dashboard application |
| [checks.js](checks.js) | Business logic and validation rules |
| [verify.cjs](verify.cjs) | Automated testing script |
| [Test results.txt](Test%20results.txt) | Recorded automated test results |

## Running the Application

1. Download the repository.
2. Open Catering desk.html in a web browser.
3. Review and interact with the dashboard using the
   included demonstration records.

## Running Automated Tests

With Node.js installed, navigate to the project directory
in a terminal and execute:

    node verify.cjs

The automated test script evaluates business rules,
simulates dashboard behavior, verifies expected outcomes,
and generates an updated test results file.

Dashboard tests use controlled demonstration records.
Stripe payment testing was performed separately within
the sandbox environment.

## Project Purpose

The Catering Dashboard was developed to address operational
challenges within catering businesses through structured
information management, workflow automation, business rules,
and data validation.

This repository documents the technical implementation,
quality assurance activities, validation controls, and
development decisions supporting the application.


## Technical Documentation

- [QA Test Cases](docs/test-cases.md)
- [Defect Reports and Resolutions](docs/defect-reports.md)
- [QA Testing Evidence](docs/evidence/README.md)
- [Automated Test Runner](verify.cjs)
- [Business Logic and Validation Rules](checks.js)
- [Latest Automated Test Results](docs/evidence/EV-008-automated-retest-2026-12-24.txt)

## Latest Automated Test Execution

- Execution date: December 24, 2026
- Environment: macOS, ARM64
- Node.js: v26.15.1
- npm: 11.21.3
- Total automated checks: 44
- Passed: 44
- Failed: 0
- Pass rate: 100%

Testing was successfully reproduced in an isolated local
environment using simulated application data.
