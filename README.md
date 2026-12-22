# Genoxy Scientific & Analytical Co. — website starter

A responsive bilingual (English/Bangla) static storefront designed for GitHub Pages.

## Included
- Responsive homepage and product catalogue
- Search and category filters
- Cart UI and sample BDT pricing
- Product enquiry flow using the visitor's email app
- SEO metadata, canonical URL placeholder, sitemap and robots file
- Organization structured data
- English/Bangla language toggle

## Important before launch
1. Replace all sample products, prices, product descriptions and contact details with verified company information.
2. The supplied Genoxy logo is included as `assets/genoxy-logo.jpg`; WhatsApp is set to +8801843-482903.
3. Update the canonical URL in `index.html` and URLs in `sitemap.xml`.
4. Replace `info@genoxyanalytical.com` and the WhatsApp placeholder.
5. Add real product images, manufacturer datasheets and verified specifications.
6. **Payments are not live.** GitHub Pages only hosts static files. A real online store needs a secure backend/serverless function, database, order management and payment gateway integration (for example a Bangladesh-supported gateway). Never put payment secret keys in GitHub client-side code.
7. Add privacy, terms, delivery, return/refund and warranty policies before accepting orders.

## Publish on GitHub Pages
1. Create a GitHub account and a new public repository named exactly `YOUR-USERNAME.github.io`.
2. Upload the contents of this folder (not the folder itself) to the repository root.
3. In Settings → Pages, select Deploy from a branch, choose `main` and `/ (root)`, then Save.
4. Your site will appear at `https://YOUR-USERNAME.github.io/` after GitHub builds it.
5. Later connect a custom domain under Settings → Pages → Custom domain and configure the DNS records at your domain registrar.

## SEO next steps
- Verify the site in Google Search Console and submit `/sitemap.xml`.
- Publish a unique page for every real model, including accurate specifications, applications, datasheets and original photos.
- Build relevant Bangladesh-focused category and application pages.
- Do not use hidden keywords, copied manufacturer text or fake reviews.
- Google ranking is not guaranteed; it grows through useful content, technical quality and authority.

## Payment architecture recommendation
Use a server-side integration with a gateway supported for your business and bank account. The browser should create an order through your backend; the backend should initiate the gateway session, verify the payment callback/webhook and only then mark an order as paid.

## Payment method choices in the demo checkout
The checkout UI presents SSLCOMMERZ, bKash Merchant and Nagad Merchant as selectable options. SSLCOMMERZ is not designated as the exclusive or primary gateway. These are display-only choices until merchant accounts, backend order creation, gateway initiation and payment verification are implemented.


## Scientific product fields
The demo admin product form includes manufacturer, brand, model number, technical specifications, datasheet PDF URL, warranty, country of origin, stock quantity, regular price, special offer price and product image URL. These demo records are stored only in local browser storage; they are not a shared production database.


## Product categories
- Analytical Instruments
- Water Quality Instruments
- Laboratory Equipment
- Chromatography & Mass Spectrometry
- Molecular Spectroscopy
- Laboratory Consumables
- Biotechnology & Molecular Biology
- Microbiology
- Electronics & Software
- Others
Admin can add more categories. Excel import also adds new category names.
