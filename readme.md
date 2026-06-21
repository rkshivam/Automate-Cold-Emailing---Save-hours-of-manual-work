# Resilient Cold Outreach Automated Pipeline

> **"Automate Cold Emailing — Save hours of manual work."**

A robust, 4-stage automated cold outreach system built with **Node.js**. This pipeline takes a list of company domains, fetches key decision-makers, cleans/resolves email structures, and triggers personalized cold emails dynamically.

The core philosophy behind this project is **Production-Grade Resilience**—ensuring the pipeline never crashes, handles third-party API limitations gracefully, and always maintains an end-to-end data flow.

---

## 📐 Architecture & Workflow

Here is the high-level architecture of how data flows through the 4 stages of the pipeline:


![Code Flow - HLD](./utils/hld.png)

### The 4 Stages:
1. **Stage 1 (Domain Input - Ocean.io):** Receives the target company domains (e.g., `flipkart.com`, `meesho.com`).
2. **Stage 2 (Data Enrichment - Prospeo/Hunter.io/Tomba.io):** Extracts names and roles of top decision-makers.
3. **Stage 3 (Email Resolution & Fallback - Eazyreach):** Validates emails or hooks up fallback mechanisms if data is missing.
4. **Stage 4 (Delivery - Brevo SMTP/API):** Compiles dynamic templates and dispatches live emails.

---

![Real Test Emails - from brevo](./utils/emails.png)

## 💡 Tradeoffs --

### 1. Why limit to exactly 2 Leads per Company? (Cost & Credit Optimization)
* **The Decision:** The script explicitly slices the API response to process only the top 2 decision-makers per domain.
* **The Reason:** Multi-stage API pipelines consume credits rapidly. By restricting the batch size per domain, we drastically minimize API credit consumption while keeping the sample size relevant enough to demonstrate a full production-level workflow. It’s a pragmatic approach to budget-friendly testing.

### 2. If Prospeo gives verified emails, why do we need Eazyreach?
* **Real-World Fallback Architecture:** In an ideal world, Prospeo returns a 100% verified email. But in production, external APIs fail, rate limits kick in, or certain domains return empty (`null`) profiles.
* **Eazyreach's Role:** Eazyreach acts as our **Safety Net (Resolution Layer)**. If Stage 2 fails to provide an email, Eazyreach captures the `null` value, prevents the script from throwing a fatal crash, and dynamically maps a fallback routing email (e.g., our test mailbox) so the delivery stage (Brevo) can still execute its logic flawlessly.

---

![Email Payload](./utils/email_payload.png)


## Problems and their solutions - 

As a developer without a *GitHub Education Pack* or corporate premium access, this project was built entirely within the constraints of **Free-Tier Ecosystems**. Navigating these strict boundaries shaped the robust error-handling architecture of the app.

Here is the chronological journey of the issues faced and how they were engineered around:

### Issue 1: The B2B API "Webmail" Blockade (Hunter.io & Tomba.io)
* **The Problem:** Attempted to integrate **Hunter.io** and later **Tomba.io** as alternative email finders. Both platforms immediately rejected registrations coming from personal webmail addresses (`@gmail.com`), strictly demanding a business or institutional domain.
* **The Realization:** Most modern B2B SaaS tools lock out independent developers using free tiers to prevent spam registrations.

### Issue 2: Prospeo Free Tier Restrictions (`company-email-finder` Lock)
* **The Problem:** Prospeo allows account creation via Gmail, but testing the bulk `/v1/company-email-finder` endpoint consistently threw `{"req_status":false,"error_toast":"An error occurred"}`.
* **The Cause:** Investigation revealed that bulk domain search features are restricted/disabled for unpaid free-tier API tokens.

### 🛠️ The Ultimate Solution: The API Sandbox Layer
Instead of letting the pipeline break due to third-party commercial paywalls, a **Sandbox/Simulation Layer** was engineered directly inside the service layer (`prospeoService.js`).

* **How it Works:** The service uses a resilient `try-catch` block. If the live API returns an authorization or tier error, the `catch` mechanism gracefully intercept the failure, flags an **"API Sandbox Mode"** log, and simulates a valid JSON payload containing structured placeholder leadership data matching the input domains (e.g., matching Flipkart with its actual CEO context).
* **The Result:** The pipeline stays 100% active. Stage 3 resolves the mock data, and Stage 4 (Brevo) successfully fires live, fully dynamic emails to the test inbox without a single runtime interrupt.

---

## ⚙️ Setup & Installation

1. Clone this repository and navigate to the project directory.
2. Install the necessary dependencies - npm install
3. Get api key from Brevo (api key not SMTP key)
4. Setup Env variables
5. Run using - node src/main.js

Thanks - welcome PR's from hearts not LLM's