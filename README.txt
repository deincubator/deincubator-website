DE INCUBATOR WEBSITE - HOW TO PUT IT ONLINE
===========================================

PREVIEW ON YOUR LAPTOP
  Double-click index.html. Fonts are stored in assets/fonts, so it works offline.

UPLOAD (GoDaddy Linux/cPanel hosting, or any Apache host such as Hostinger)
  1. cPanel > File Manager > public_html
  2. Upload ALL files and folders from this folder (including the hidden
     ".htaccess" file - turn on "Show hidden files" in File Manager settings).
  3. Visit https://deincubator.com and test every page.
  Note: GoDaddy *Website Builder* cannot host custom HTML. You need a hosting
  plan (cPanel) or a free host such as Netlify / Cloudflare Pages, and then
  point the deincubator.com domain to it in GoDaddy DNS.

AFTER GOING LIVE (SEO)
  1. Google Search Console: add deincubator.com, verify, and submit
     https://deincubator.com/sitemap.xml
  2. Bing Webmaster Tools: import from Search Console.
  3. Google Business Profile: create/claim the Singapore office listing,
     using exactly the same name, address and phone as the website footer.
  4. Old Website Builder URLs are redirected to the new pages (see HOSTING ON GITHUB PAGES),
     so existing Google links keep working.
  5. Test: pagespeed.web.dev and search.google.com/test/rich-results

SETTINGS YOU CAN CHANGE (assets/js/main.js, first lines)
  BOOKING_URL = ''   Paste your Calendly (or Google Calendar booking) link. All
                     "Book a 30-minute call" buttons then open it.
  GA4_ID = ''        Paste your Google Analytics 4 Measurement ID (G-XXXXXXX).
                     A consent banner appears; analytics load only after Accept.

  FORMSPREE_ID = ''  Paste the form ID from formspree.io (the part after /f/).

FORMS (contact-us.html and ip-health-check.html)
  On GitHub Pages: set FORMSPREE_ID above. Submissions are emailed to you and
  listed in your Formspree dashboard. Each email shows which form it came from
  ("form-name": enquiry or ip-health-check).
  Until FORMSPREE_ID is set, forms fall back to opening the visitor's email app.
  (On Netlify, forms also work without Formspree via Netlify Forms.)
  Successful submissions go to thank-you.html (not indexed by search engines).

HOSTING ON GITHUB PAGES
  CNAME (deincubator.com) and .nojekyll must stay in the root folder.
  Old Website Builder URLs are redirected by small pages in the folders
  de-incubator/, product-&-services/ and clientele-&-incubatees/.
  /about-us and /contact-us work automatically on GitHub Pages.

NEW PAGES
  work-with-us.html     engagement models, process and FAQ
  ip-health-check.html  lead-magnet questionnaire
  thank-you.html        form confirmation
  insights-quantum-technologies.html, insights-power-electronics-energy.html,
  insights-embedded-systems-security.html, insights-patents-ip-strategy.html
                        topic hub pages (linked from Insights, service pages and
                        each article's topic label). Add new articles to their hub.
  nda.html              online NDA (not indexed, not in the menu). Send clients the link
                        https://deincubator.com/nda.html . Settings: first lines of
                        assets/js/nda.js (NDA_FORMSPREE_ID, NDA_EMAIL, NDA_VERSION).
  contact-us.html#book  inline Calendly calendar (shown once BOOKING_URL is set)

INSIGHTS, PDFs AND INVENTION DISCLOSURES
  - Every full article and case study has a "Download PDF" button. The PDFs
    are in the pdf/ folder (pdf/<article-name>.pdf). Each PDF carries clickable
    links to deincubator.com, the online article and the author's LinkedIn.
    If you edit an article, its PDF does not update by itself: open the
    article in Chrome, press Ctrl+P, choose "Save as PDF", and replace the
    file in pdf/ with the same name (the printed page shows the deincubator.com
    banner automatically).
  - case-study-*.html are full, redacted case studies; they are linked from
    case-studies.html and also listed on insights.html.
  - All articles are authored by Dr. Rajiv Ranjan, with his photo and LinkedIn
    profile (https://www.linkedin.com/in/rajiv-ranjan-singh-sengar/).
  - insight-*.html pages marked "2021 archive" come from the earlier LinkedIn
    account. invention-disclosures.html is the investor-facing page;
    contact-us.html#invest opens the form with "Investment and partnerships"
    selected.

CONTACT FORM (old notes below are superseded by FORMS above)
  The form opens the visitor's email app with the message filled in (works
  on any host, no server code). To receive submissions directly instead,
  create a free form at formspree.io and replace the <form ...> line in
  contact-us.html with the code Formspree gives you.

FILES
  index.html, incubation.html, engineering.html, quantum-technologies.html, embedded-iot-engineering.html,
  embedded-security-edge-ai.html, power-electronics-firmware.html,
  industrial-automation-hvac.html, storage-uefi-firmware.html, satellite-iot.html,
  case-studies.html, insights.html, academic-research-support.html, clients-and-events.html,
  about-us.html, contact-us.html, invention-disclosures.html, 404.html - pages
  insight-*.html, case-study-*.html          - articles and case studies
  pdf/                                       - PDF of every article
  assets/css/style.css, assets/js/main.js    - design and menu/form script
  sitemap.xml, robots.txt, favicon.svg, site.webmanifest
  images/                                    - optimised photos and logos
