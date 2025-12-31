# Admin & Operations Design Using Google Workspace

This document outlines a practical, low-code strategy for building the administrative and operational backend for the ZUDS website. This approach leverages Google Workspace products (Forms, Sheets, Drive, Calendar) to handle the functionalities identified in the admin-specific design, complementing the main static website.

---

## 1. Membership & Interest Form Management

This system handles new member intake from the website's "Get Involved" form.

*   **Tools:**
    *   **Google Forms:** To create the interest form.
    *   **Google Sheets:** To automatically collect and manage responses.

*   **Workflow:**
    1.  **Create a Form:** Build a Google Form with all necessary fields (e.g., Name, Student ID, Email, areas of interest).
    2.  **Link to a Sheet:** In the "Responses" tab of your Google Form, click the icon to "Link to Sheets." This will automatically create a new Google Sheet where all form submissions will appear in real-time.
    3.  **Embed on Website:** Go to the "Send" option in Google Forms, select the `< >` (Embed) tab, and copy the HTML snippet. Place this snippet into your website's HTML where the `[ Embedded Interest Form ]` placeholder is.
    4.  **Manage Roster:** The executive committee can review the Google Sheet of submissions. Approved members can be copied to a separate, official "Member Roster" sheet.

*   **Permissions:** Share the response Google Sheet with "Editor" access only for the relevant committee members (e.g., Secretary, President).

## 2. Financial Management

This replaces the manual tracking of finances in Markdown files with a dynamic, spreadsheet-based system.

*   **Tool:**
    *   **Google Sheets:** To act as a complete financial ledger.

*   **Workflow:**
    1.  **Create a Workbook:** Create a new Google Sheet named "ZUDS Finances."
    2.  **Use Separate Tabs:** Create tabs for `Budget`, `Contribution Tracker`, and `Event Expenses`.
    3.  **Build a Dashboard:** Create a summary tab that uses formulas and charts to pull data from the other tabs, showing key metrics like "Total Funds," "Budget Remaining," and "Expenses to Date."

*   **Permissions:** Share this workbook only with the Treasurer and President.

## 3. Secure Document & Records Archive

This creates a secure, private repository for sensitive internal documents.

*   **Tool:**
    *   **Google Drive (Shared Drive):** For robust permission control and file storage.

*   **Workflow:**
    1.  **Create a Shared Drive:** In Google Drive, create a "Shared Drive" named "ZUDS Executive Committee." Shared Drives are better for team ownership than personal folders.
    2.  **Recreate Folder Structure:** Inside the Shared Drive, create folders for `01_governance`, `meeting_minutes`, `election_records`, etc.
    3.  **Upload Documents:** Upload and manage all sensitive documents in this centralized location.

*   **Permissions:** Use the "Manage members" feature of the Shared Drive to grant access only to specific executive members. You can assign different roles (Viewer, Contributor, Manager) for granular control.

## 4. Task & Event Coordination

This system helps the committee manage internal projects and public events.

*   **Tools:**
    *   **Google Calendar:** For scheduling and publicizing events.
    *   **Google Tasks** or **Google Sheets:** for internal project management.

*   **Workflow:**
    1.  **Events (Calendar):**
        *   Create a new, shared Google Calendar for the society.
        *   Schedule all public events (debates, workshops, speaker sessions) on this calendar.
        *   The calendar can be embedded on the website to automatically display an "Upcoming Events" section.
    2.  **Tasks (Sheets/Tasks):**
        *   Use a shared Google Tasks list or a simple Google Sheet with columns like `Task`, `Assigned To`, `Due Date`, and `Status` to manage internal projects and responsibilities.

*   **Permissions:** The Google Calendar can be made public (for embedding), while the task list would be shared only among committee members.

## 5. Website Content Updates

This workflow allows for collaborative content editing without requiring every editor to use Git.

*   **Tools:**
    *   **Google Docs:** For drafting and collaborating on website content.
    *   **Git & GitHub:** As the single source of truth for the final, published content.

*   **Workflow:**
    1.  **Draft in Google Docs:** Committee members can write or edit website content in Google Docs, using its commenting and suggestion features.
    2.  **Finalize Content:** Once the content is approved, a designated "webmaster" or tech-savvy member takes the final text.
    3.  **Manual Update:** The webmaster manually copies the content from Google Docs, formats it into Markdown (`.md`), and commits the changes to the appropriate file in the GitHub repository.
    4.  **Automatic Deployment:** The commit to the `main` branch triggers the Static Site Generator (via GitHub Pages, Netlify, etc.) to rebuild and deploy the updated website.

This manual step is the clearest and most reliable process, ensuring a quality check before anything goes live.
