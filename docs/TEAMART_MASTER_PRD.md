# Teamart-go_next Master PRD

## 1. Vision
Teamart-go_next is an AI-native, multi-tenant social commerce platform that unifies discovery, creator-led commerce, marketplace operations, livestream shopping, and merchant management in a single experience.

The platform is designed for:
- creators who want to monetize content and livestreams
- merchants who need seller tools and inventory management
- customers who expect fast discovery and instant checkout
- administrators who need visibility, moderation, and governance

## 2. Core Objectives
The product should enable users to:
- discover products quickly
- watch livestreams and shop in real time
- purchase instantly with flexible payments
- become creators or merchants
- earn affiliate commissions
- manage stores and campaigns
- receive AI-assisted recommendations

## 3. Primary User Roles
### Customer
- browse products
- watch livestreams
- add to cart and checkout
- track orders
- follow creators and merchants
- receive recommendations

### Merchant
- manage products and inventory
- handle orders, payments, and refunds
- operate storefronts and campaigns
- collaborate with creators and affiliates
- review analytics and finances

### Creator
- publish livestreams
- attach products to content
- build follower communities
- generate affiliate revenue
- access analytics and campaign opportunities

### Admin
- manage users, stores, products, orders, livestreams, and payments
- monitor moderation and fraud
- configure platform policies and reports

## 4. Core Experience Modules
### Homepage
- AI recommendations
- trending products
- live sessions
- flash sales
- recommended creators and merchants
- search and categories

### Social Commerce Feed
- vertical, TikTok-style content cards
- creator and merchant attribution
- pinned products
- commerce actions such as add to cart and buy now
- infinite scrolling and optimistic UI updates

### Livestream Commerce
- pinned products
- live chat and reactions
- viewer counts and product carousel
- creator and merchant profiles
- instant checkout and replay support

### Product Experience
- product detail pages
- variants and galleries
- reviews and specifications
- recommendations and related products
- wishlist and recently viewed

### Search and Discovery
- unified search across products, creators, merchants, livestreams, and stores
- autocomplete and filtering
- sorting and AI ranking

### Cart and Checkout
- persistent cart across sessions
- coupon and affiliate support
- inventory validation
- multi-payment support including Stripe, Flutterwave, Paystack, wallet, Apple Pay, and Google Pay

### Orders and Fulfillment
- statuses from pending to delivered
- tracking, invoices, labels, returns, and refunds

## 5. Business and Platform Requirements
- multi-tenant architecture
- mobile-first experiences
- scalable operations for tens of thousands of concurrent users
- secure authentication with email/password, OTP, password reset, MFA, and role-based access
- enterprise-ready analytics, moderation, and reporting

## 6. Technical Direction
### Frontend
- Next.js App Router
- React and TypeScript
- Tailwind CSS
- server components where appropriate
- optimistic UI updates and responsive layouts

### Backend
- Go-based services with clean architecture and repository patterns
- REST APIs with OpenAPI documentation
- background jobs, Redis, Postgres, and WebSockets

### Data Layer
- PostgreSQL
- tables for users, profiles, stores, products, variants, categories, orders, payments, shipments, returns, coupons, reviews, creators, livestreams, messages, notifications, analytics, sessions, and audit logs

### Security and Reliability
- JWT and refresh-token support
- RBAC
- validation, rate limiting, CSRF protection, XSS prevention, and SQL injection prevention
- logging, monitoring, and backup processes

## 7. Implementation Scope for the Current Repository
The existing repository already includes a strong starting point for:
- authentication and sessions
- database schema for users, stores, products, livestreams, and categories
- storefront pages for home, products, cart, login, register, seller, creator, and admin

The next implementation priorities are:
1. complete product and store management APIs
2. order and checkout flows
3. seller center dashboards and merchant onboarding
4. creator studio workflows and affiliate experiences
5. admin moderation and reporting tools
6. AI recommendation and search ranking layers
7. production hardening and observability

## 8. Recommended Delivery Phases
### Phase 1 — Foundation
- finalize authentication and role-based routing
- wire product and store APIs
- create stable data seeding and migrations

### Phase 2 — Commerce Core
- implement cart, checkout, and order processing
- add payments and shipping status handling
- improve product detail and search experiences

### Phase 3 — Creator and Merchant Tools
- ship seller dashboard modules
- launch creator studio and affiliate workflows
- add livestream management and campaign screens

### Phase 4 — Intelligence and Growth
- add recommendation engine hooks
- introduce personalization and analytics surfaces
- improve moderation and fraud controls

### Phase 5 — Production Readiness
- add testing, monitoring, CI/CD, and deployment automation
- finish security review and load testing
- document operational runbooks

## 9. Acceptance Criteria
The platform should be considered successful when it:
- feels like a polished social commerce experience rather than a demo
- supports customer, merchant, creator, and admin journeys end to end
- scales reliably under high traffic
- uses real data flows and production-grade architecture
- provides a clear path to multi-region and multi-currency expansion
