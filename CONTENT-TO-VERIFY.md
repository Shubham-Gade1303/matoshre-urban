# Matoshree Urban content review

## What the project supplied

The original export has 38 public routes. The repository supplied two translations, 11 loan topics, two deposit topics and one group account enquiry, six digital service topics, a phone number, an email address and a street address. The office map uses the owner's Vihamandwa pin. The calendar and the requested card kit were absent. The existing loan, deposit and service pages remain enquiry guides. Their presence should never be treated as proof of current availability.

The upgrade adds website privacy and grievance guidance, an opening ceremony gallery and a Careers page, bringing the current export to 42 public routes. It adds product selection, product-specific WhatsApp drafts and questions for a branch visit. The existing transfer simulation and new card demonstration move no money. The website does not submit applications or send email on behalf of visitors.

## Client checklist before publication

- [ ] Provide the dated Matoshree calendar and the approved Marathi and English product list. Compare the calendar against gold, home, vehicle, personal, Baliraja agricultural assistance, crop, women's self-help group, salary, loan against FD, cash credit and daily savings loans. Confirm whether each accepts enquiries and remove any withdrawn items.
- [ ] Confirm daily and fixed deposits, group account classification, other deposit schemes, eligibility, payout options, renewal, early withdrawal and terms. Provide an approved checklist for each loan covering documents, collateral, guarantors, limits and eligibility. Current pages ask questions instead of stating requirements.
- [ ] Confirm SMS, Aadhaar, online and mobile banking, electricity payments and cheque clearing. Supply official links and activation instructions if applicable. The UPI illustration does not verify UPI availability.
- [ ] Provide signed, effective-dated rate and fee sheets with terms, applicable products and a public source. Calculators take the visitor's rate. Input ranges are calculation limits only. Confirm the monthly reducing EMI and quarterly FD estimates are appropriate illustrations.
- [ ] Verify the registered bilingual name, office address, opening hours, street-level location, phone and WhatsApp number. The supplied Google Maps link identifies Vihamandwa. Verify it pinpoints the intended entrance. Confirm organisation history, mission and vision.
- [ ] Supply the current board roster, terms, roles, approved portraits and permissions. For financial highlights supply audited dates, units, published source and exact figures. No figures or names are prefilled.
- [ ] Supply dated news and notices, approved gallery images with bilingual captions and rights, and current downloadable forms with version dates and accessible files.
- [ ] Supply the approved privacy policy, hosting and message retention information, designated grievance officer, escalation channels and resolution timelines. Current guidance describes the website and general office contact only. Confirm whether an enquiry backend is required.
- [ ] Confirm production domain for canonical URLs and sitemap. Supply the original card kit and instructions if exact asset parity is required. The local hero uses existing artwork.

## Publishing workflow

Keep unapproved material here or in a private review document. Keep personal records, confidential sources and credentials out of the repository. Only add approved public data to src/lib/publications.ts. Its records require a date and source. Supply both languages for all localised fields. Store authorised downloads and photographs under public/ and reference them by root-relative path. Add approved eligibility information by loan slug. Update both message files and src/lib/routes.ts together when the catalogue changes.

The build includes board, news, notices, gallery and forms routes only for populated collections. Financial highlights, rate rows and confirmed requirements appear only when supplied. Rebuild and redeploy the full out/ directory after publication changes. Check both languages and remove superseded files from the host.
