# Admin Panel: Functional Design Brief for Designers

This document outlines the required features and user roles for the ZCAS University Debate Society's secure admin panel. The goal is to create a unified, intuitive interface for managing the society's internal operations.

---

## High-Level Concept

We will build a single, unified admin panel (e.g., located at `/admin` on the main site). Access will be role-based, meaning what a user sees and can do depends on their position in the society.

The design should be clean, professional, and prioritize ease-of-use for non-technical users.

---

## Core Functional Areas & User Journeys

Here are the five main sections of the admin panel. A user might only have access to one or more of these depending on their role.

### 1. Membership and Interest Form Management
*   **Purpose:** To manage new people wanting to join the society.
*   **Key Screens/Components:**
    *   A list or table view of all submissions from the website's "Get Involved" form.
    *   Columns should include Name, Email, Student ID, and date of submission.
    *   Each row should have "Approve" and "Reject" buttons.
    *   A separate view or tab to see the official, current "Member Roster."

### 2. Content Management System (CMS)
*   **Purpose:** To allow designated users to update the public website's content without touching any code.
*   **Key Screens/Components:**
    *   A dashboard listing all editable pages (e.g., "Home", "About Us", "What We Do").
    *   A simple, rich-text editor (like the one in Google Docs or Medium) for editing the content of each page.
    *   A way to create new posts or announcements.
    *   A "Save" or "Publish" button that pushes the changes to the live site.

### 3. Financial Management Dashboard
*   **Purpose:** To give the society's treasurer a private and simple way to track finances.
*   **Key Screens/Components:**
    *   A dashboard view with summary cards: "Total Budget," "Total Contributions," "Total Expenses," "Remaining Balance."
    *   A form to add a new expense or contribution record.
    *   A table view listing all financial transactions with columns for date, description, amount, and type (income/expense).

### 4. Secure Document & Records Archive
*   **Purpose:** A secure, internal-only file storage area for sensitive documents.
*   **Key Screens/Components:**
    *   A familiar file-browser interface with folders (e.g., "Meeting Minutes," "Election Records," "Disciplinary Records").
    *   The ability to upload new files into these folders.
    *   The ability to click and view/download existing documents.
    *   An "Upload" button should be prominent.

### 5. Task and Event Coordination
*   **Purpose:** A simple project management tool for committee members to organize their work.
*   **Key Screens/Components:**
    *   A "Task Board" view (similar to Trello or Asana) with columns like "To Do," "In Progress," and "Done."
    *   The ability to create a new task "card" with a title, description, assigned member, and due date.
    *   Users should be able to drag-and-drop tasks between columns.
    *   An "Event Calendar" view could also be included to show upcoming event-related deadlines.

---

## User Roles & Permissions

The design needs to accommodate the following user roles, which will determine which of the above sections are visible:

*   **President/Secretary:** Has access to **all five** functional areas.
*   **Treasurer:** Has access to the **Financial Management Dashboard** and the **Secure Document Archive**.
*   **Marketing Lead:** Has access to the **Content Management System (CMS)**.
*   **Committee Leads:** Have access to **Task and Event Coordination**.
*   **General Members (logged in):** Can view their own profile (a simple screen showing their name and status) but none of the admin sections above.
