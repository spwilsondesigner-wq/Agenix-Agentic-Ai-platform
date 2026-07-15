Design a complete feature flow for an **“Agent Configuration (YAML Versioning System)”** in a modern AI Healthcare SaaS platform.

GOAL:
Enable users to view, edit, version, compare, and safely manage YAML-based configurations for AI agents, with support for both technical and non-technical users.

STYLE & DESIGN SYSTEM:

* Clean enterprise healthcare UI
* Minimal, structured, high readability
* Primary color: medical blue (#1E88E5)
* Neutral gray backgrounds
* WCAG AA accessible contrast
* Font: Inter or similar
* 8px spacing system
* Soft shadows, 12px rounded corners
* Subtle dividers, not heavy borders

GLOBAL LAYOUT:

* Left sidebar navigation:

  * Dashboard
  * Agents
  * Patients
  * Analytics
  * --- divider ---
  * Agent Configurations (highlighted active state)
  * Settings
* Top bar with page title and breadcrumbs

---

## SCREEN 1: AGENT LIST (ENTRY POINT)

* Table or card list of agents
* Each agent card shows:

  * Agent name
  * Status (Active / Draft)
  * Last updated
  * CTA: “View Configurations”
* Search + filter at top

---

## SCREEN 2: AGENT CONFIGURATION DASHBOARD

Header:

* Agent Name (e.g., “Diabetes Risk Advisor”)
* Active Version badge (e.g., v3.2)
* Buttons:

  * “Edit Configuration”
  * “Rollback”
  * “Compare Versions”

Main Layout:

* Two-column layout

LEFT PANEL (Version History):

* List of versions:

  * v3.2 (Active, highlighted)
  * v3.1
  * v3.0
* Each item shows:

  * Version number
  * Date
  * Author
  * “View” button
* Ability to select version

RIGHT PANEL (Configuration Viewer):

* Read-only YAML viewer
* Syntax highlighting (Monaco editor style)
* Scrollable content
* Sections:

  * Model settings
  * Prompt block
  * Parameters
* Buttons:

  * “Edit”
  * “Duplicate Version”

---

## SCREEN 3: YAML EDITOR (ADVANCED MODE)

Header:

* “Edit Configuration (v3.2 → v3.3)”

Main Area:

* Full-width YAML editor
* Syntax highlighting
* Line numbers
* Monospace font

Right Sidebar:

* Validation Panel:

  * Errors (red)
  * Warnings (yellow)
  * Success state (green check)

Bottom Actions:

* “Save as New Version” (Primary)
* “Cancel”

Include:

* Inline error highlighting
* Tooltip for YAML fields

---

## SCREEN 4: FORM VIEW (NON-TECH USERS)

Toggle at top:
[ Form View | YAML View ]

Form Fields:

* Model (dropdown)
* Temperature (slider)
* Max Tokens (input)
* System Prompt (textarea)
* User Prompt Template (textarea)

Features:

* Helper text for each field
* Character counter
* “Reset to Default” option

Ensure:

* Changes sync with YAML view

---

## SCREEN 5: VERSION DIFF VIEW

Header:

* “Compare Versions: v3.2 vs v3.3”

Main Area:

* Side-by-side or inline diff viewer

Visual Design:

* Removed lines in red
* Added lines in green
* Unchanged lines in gray

Include:

* Scroll sync
* Toggle: inline vs split view

---

## SCREEN 6: ROLLBACK CONFIRMATION MODAL

Modal content:

* Title: “Rollback to Previous Version?”
* Message:
  “This will make v3.1 the active configuration.”
* Warning note about impact on live agents

Actions:

* “Confirm Rollback” (Primary)
* “Cancel”

---

## SCREEN 7: EMPTY STATE

* Message: “No configurations found”
* Subtext: “Create your first configuration to get started”
* CTA: “Create Configuration”

---

INTERACTION REQUIREMENTS:

* Smooth transitions between views
* Hover and focus states on all interactive elements
* Keyboard accessible navigation
* Sticky headers for long YAML content
* Loading skeleton states

---

UX DETAILS:

* Always show “Active Version” clearly
* Never allow overwrite — only “Save as New Version”
* Show audit info (created by, timestamp)
* Use badges for version status
* Show warning if editing active production config

---

TONE:

* Professional, clinical, trustworthy
* Avoid overly decorative visuals
* Prioritize clarity and hierarchy

OUTPUT:
Create high-fidelity, developer-ready UI screens covering all states above, consistent as a single design system.
