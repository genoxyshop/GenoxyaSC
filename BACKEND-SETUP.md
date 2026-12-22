# GENOXY — Production backend plan

## Current package status
The storefront is a static GitHub Pages site. `admin.html` is a **local demonstration only**. Its demo access code is visible in the source and must never be treated as secure authentication. Product and order demo records use browser localStorage and are not shared between customers or devices.

## Recommended production architecture
- Frontend: GitHub Pages (or a custom domain pointed to GitHub Pages).
- Backend/database/authentication: Supabase (Postgres + Auth + Row Level Security) or an equivalent managed backend.
- Payment: separate server-side integrations for SSLCOMMERZ, bKash Merchant and Nagad Merchant, subject to merchant onboarding and each provider's current API requirements.
- Product images and datasheets: managed object storage with access policies.
- Transaction emails: trusted email provider or server-side mail service.

## Minimum database tables
- `profiles`: user ID, name, phone, role (customer/admin); role assignment must be server-controlled.
- `categories`: name, slug, active.
- `products`: SKU, name, slug, category ID, description, price, currency, stock, active, image URL, datasheet URL.
- `orders`: order number, customer ID, customer details, delivery address, subtotal, delivery fee, total, status, payment method, payment status, created time.
- `order_items`: order ID, product ID, SKU/name snapshot, quantity, unit price.
- `payments`: order ID, provider, provider transaction ID, amount, currency, status, verified timestamp. Never store card numbers or CVV.

## Required security rules
1. Admin actions require authenticated admin role verified by database policies, not a hard-coded browser password.
2. Public visitors may read active products only.
3. Customers may read their own orders; admins may read/manage all orders.
4. Stock changes and order creation must run transactionally on the server.
5. Payment success must be verified server-to-server or via signed webhook/callback before marking an order paid.
6. Never expose service-role keys, gateway secrets or private API keys in GitHub frontend files.
7. Add rate limiting, input validation, audit logging, backups and privacy/terms/refund/delivery pages.

## Payment options
The checkout UI can show SSLCOMMERZ, bKash Merchant and Nagad Merchant as choices. Each provider needs a separate approved merchant account and server-side integration. A selected method is not a completed payment. SSLCOMMERZ is not designated as the only or primary provider.

## Before production
- Create the Supabase project and configure Auth, tables, RLS and storage.
- Create server-side functions for order creation and each payment provider.
- Add environment secrets in the backend hosting provider, never in the public GitHub repository.
- Replace demo catalogue data with verified product data and prices.
- Test payment success, failure, cancellation, duplicate callbacks, refunds and stock race conditions.
- Test admin access with separate admin and customer accounts.


## Excel bulk import and categories (demo)
Admin accepts .xlsx, .xls and .csv via SheetJS from jsDelivr. Download `genoxy-product-import-template.xlsx`, fill one product per row, then upload. Matching SKU updates an existing product; otherwise Model Number + Product Name can match. New category names in the import are added automatically. Export downloads the current catalogue as Excel. Current data is local browser storage only; production imports must be authenticated and validated server-side.
