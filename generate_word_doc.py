import os
import docx
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

def set_cell_background(cell, fill_hex):
    """Sets background color of a table cell."""
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tc_pr.append(shd)

def set_cell_margins(cell, top=120, bottom=120, left=150, right=150):
    """Sets cell padding (in twips: 20 twips = 1 pt)."""
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_mar = parse_xml(
        f'<w:tcMar {nsdecls("w")}>'
        f'<w:top w:w="{top}" w:type="dxa"/>'
        f'<w:bottom w:w="{bottom}" w:type="dxa"/>'
        f'<w:left w:w="{left}" w:type="dxa"/>'
        f'<w:right w:w="{right}" w:type="dxa"/>'
        f'</w:tcMar>'
    )
    tc_pr.append(tc_mar)

def set_table_borders(table, color="CBD5E1", sz="4", val="single"):
    """Sets subtle borders for a table."""
    tbl_pr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'<w:top w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:bottom w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:left w:val="none"/>'
        f'<w:right w:val="none"/>'
        f'<w:insideH w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:insideV w:val="none"/>'
        f'</w:tblBorders>'
    )
    tbl_pr.append(borders)

def create_document():
    doc = Document()

    # Set page margins (1 inch)
    sections = doc.sections
    for section in sections:
        section.top_margin = Inches(1.0)
        section.bottom_margin = Inches(1.0)
        section.left_margin = Inches(1.0)
        section.right_margin = Inches(1.0)

    # Base Colors
    COLOR_PRIMARY = RGBColor(27, 54, 93)     # Navy Blue #1B365D
    COLOR_SECONDARY = RGBColor(13, 92, 58)   # Forest Green #0D5C3A
    COLOR_TEXT = RGBColor(30, 41, 59)        # Slate Dark #1E293B
    COLOR_MUTED = RGBColor(100, 116, 139)    # Slate Muted #64748B

    # 1. Header with Logo (if exists)
    logo_path = r"e:\sanjivani-snp-ui\public\images\sanjivani-logo.png"
    if os.path.exists(logo_path):
        p_logo = doc.add_paragraph()
        p_logo.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_logo.paragraph_format.space_before = Pt(0)
        p_logo.paragraph_format.space_after = Pt(8)
        run_logo = p_logo.add_run()
        run_logo.add_picture(logo_path, width=Inches(1.8))

    # Document Title
    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_title.paragraph_format.space_before = Pt(4)
    p_title.paragraph_format.space_after = Pt(4)
    run_title = p_title.add_run("SYSTEM REQUIREMENTS SPECIFICATION")
    run_title.font.name = "Calibri"
    run_title.font.size = Pt(22)
    run_title.font.bold = True
    run_title.font.color.rgb = COLOR_PRIMARY

    # Subtitle
    p_sub = doc.add_paragraph()
    p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_sub.paragraph_format.space_after = Pt(14)
    run_sub = p_sub.add_run("Project: Sanjivani NGO & Community Development Web Platform")
    run_sub.font.name = "Calibri"
    run_sub.font.size = Pt(13)
    run_sub.font.bold = True
    run_sub.font.color.rgb = COLOR_SECONDARY

    # Metadata Summary Box / Table
    meta_table = doc.add_table(rows=2, cols=2)
    meta_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(meta_table, color="94A3B8", sz="6")
    meta_data = [
        [("Document Type:", " Technical Specification & Requirements (SRS)"), ("Academic Target:", " Project Report / Final Submission")],
        [("Architecture:", " Full-Stack Modern Web Application"), ("Core Technologies:", " Next.js 16, React 19, TypeScript, MySQL")]
    ]
    for r_idx, row in enumerate(meta_data):
        for c_idx, (label, val) in enumerate(row):
            cell = meta_table.cell(r_idx, c_idx)
            set_cell_background(cell, "F8FAFC")
            set_cell_margins(cell, top=100, bottom=100, left=140, right=140)
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            r1 = p.add_run(label)
            r1.font.bold = True
            r1.font.size = Pt(9.5)
            r1.font.color.rgb = COLOR_PRIMARY
            r2 = p.add_run(val)
            r2.font.size = Pt(9.5)
            r2.font.color.rgb = COLOR_TEXT

    p_spacer = doc.add_paragraph()
    p_spacer.paragraph_format.space_after = Pt(12)

    def add_heading_1(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(18)
        p.paragraph_format.space_after = Pt(6)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.font.name = "Calibri"
        run.font.size = Pt(15)
        run.font.bold = True
        run.font.color.rgb = COLOR_PRIMARY
        return p

    def add_heading_2(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(12)
        p.paragraph_format.space_after = Pt(4)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.font.name = "Calibri"
        run.font.size = Pt(12.5)
        run.font.bold = True
        run.font.color.rgb = COLOR_SECONDARY
        return p

    def add_heading_3(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(8)
        p.paragraph_format.space_after = Pt(2)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.font.name = "Calibri"
        run.font.size = Pt(11)
        run.font.bold = True
        run.font.color.rgb = COLOR_TEXT
        return p

    def add_bullet(bold_prefix, text):
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(3)
        p.paragraph_format.line_spacing = 1.15
        if bold_prefix:
            r_bold = p.add_run(bold_prefix)
            r_bold.font.name = "Calibri"
            r_bold.font.size = Pt(10.5)
            r_bold.font.bold = True
            r_bold.font.color.rgb = COLOR_TEXT
        r_text = p.add_run(text)
        r_text.font.name = "Calibri"
        r_text.font.size = Pt(10.5)
        r_text.font.color.rgb = COLOR_TEXT
        return p

    def add_body_p(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(6)
        p.paragraph_format.line_spacing = 1.15
        run = p.add_run(text)
        run.font.name = "Calibri"
        run.font.size = Pt(10.5)
        run.font.color.rgb = COLOR_TEXT
        return p

    def format_table(table, headers, rows_data, col_widths=None):
        table.alignment = WD_TABLE_ALIGNMENT.CENTER
        set_table_borders(table, color="CBD5E1", sz="4")
        
        # Header Row
        hdr_cells = table.rows[0].cells
        for idx, header_text in enumerate(headers):
            cell = hdr_cells[idx]
            set_cell_background(cell, "1B365D")  # Navy Blue
            set_cell_margins(cell, top=140, bottom=140, left=160, right=160)
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            run = p.add_run(header_text)
            run.font.name = "Calibri"
            run.font.bold = True
            run.font.size = Pt(10)
            run.font.color.rgb = RGBColor(255, 255, 255)

        # Data Rows
        for r_idx, row_items in enumerate(rows_data):
            row_cells = table.rows[r_idx + 1].cells
            bg_color = "F8FAFC" if (r_idx % 2 == 1) else "FFFFFF"
            for c_idx, val in enumerate(row_items):
                cell = row_cells[c_idx]
                set_cell_background(cell, bg_color)
                set_cell_margins(cell, top=100, bottom=100, left=140, right=140)
                cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
                p = cell.paragraphs[0]
                p.paragraph_format.space_after = Pt(0)
                p.paragraph_format.line_spacing = 1.15
                run = p.add_run(val)
                run.font.name = "Calibri"
                run.font.size = Pt(9.5)
                run.font.color.rgb = COLOR_TEXT
                if c_idx == 0:
                    run.font.bold = True

        # Apply Column Widths if provided
        if col_widths:
            for row in table.rows:
                for idx, width in enumerate(col_widths):
                    row.cells[idx].width = Inches(width)

    # ==========================
    # SECTION 1: PROJECT OVERVIEW
    # ==========================
    add_heading_1("1. PROJECT OVERVIEW")
    add_body_p(
        "The Sanjivani NGO & Community Development Web Platform (Sanjivani SNP UI) is an integrated, full-stack digital "
        "solution engineered to empower citizens, volunteers, corporate CSR sponsors, and non-governmental organizations. "
        "The platform bridges grassroots civil concerns with actionable solutions by providing transparent grievance management, "
        "state-wide and district-specific visual analytics, verified humanitarian donation campaigns with Section 80G tax exemptions, "
        "and emergency response coordination."
    )
    add_bullet("Project Name: ", "Sanjivani Community & NGO Web Portal (Sanjivani SNP UI)")
    add_bullet("Application Classification: ", "Enterprise-Grade Full-Stack Responsive Web Application")
    add_bullet("Target Domains: ", "Public Welfare, Community Grievance Redressal, Healthcare Relief, Sustainable Development Goals (SDG)")
    add_bullet("Core Purpose: ", "To deliver an intuitive, responsive web portal enabling citizens to voice local concerns, participate in democratic upvoting, explore district-level portfolios, and donate safely via secure OTP-verified authentication.")

    # ==============================
    # SECTION 2: HARDWARE REQUIREMENTS
    # ==============================
    add_heading_1("2. HARDWARE REQUIREMENTS")
    add_body_p(
        "Hardware requirements are categorized into Client-Side (devices utilized by citizens, volunteers, and donors) and "
        "Server-Side / Development Machine (infrastructure required to compile, host, and serve the application and database)."
    )

    add_heading_2("2.1 Client-Side Hardware Requirements (User End)")
    add_body_p("The web application is engineered to be lightweight and responsive across personal computers, laptops, tablets, and mobile devices.")

    client_hw_headers = ["Hardware Component", "Minimum Requirement", "Recommended Specification"]
    client_hw_rows = [
        ["Device Type", "Desktop PC, Laptop, Smartphone, or Tablet", "Modern PC, Laptop, or High-Performance Smartphone"],
        ["Processor (CPU)", "1.0 GHz Dual-Core (x86/x64 or ARM)", "2.0 GHz Quad-Core or higher (Intel Core i3/i5/i7, AMD Ryzen, Apple M-Series, Snapdragon)"],
        ["System Memory (RAM)", "2 GB RAM (Mobile) / 2 GB RAM (PC)", "4 GB to 8 GB RAM or higher"],
        ["Storage Space", "200 MB free space (for browser cache & temporary assets)", "500 MB+ free storage space"],
        ["Display Resolution", "360 x 640 pixels (Mobile) / 1024 x 768 (Desktop)", "1920 x 1080 (Full HD) or High-DPI Retina Display"],
        ["Input Peripherals", "Standard Keyboard and Mouse or Touchscreen", "Multi-touch screen display or Ergonomic Keyboard + Precision Trackpad/Mouse"],
        ["Network Adapter", "3G/4G Cellular Data or Wi-Fi (802.11 b/g/n)", "4G/5G Cellular Data or High-Speed Wi-Fi (802.11 ac/ax)"]
    ]
    t1 = doc.add_table(rows=len(client_hw_rows)+1, cols=3)
    format_table(t1, client_hw_headers, client_hw_rows, col_widths=[1.8, 2.3, 2.4])

    p_spacer2 = doc.add_paragraph()
    p_spacer2.paragraph_format.space_after = Pt(6)

    add_heading_2("2.2 Server-Side & Development Hardware Requirements")
    add_body_p("Specifications required for compiling the Next.js runtime, executing serverless route handlers, and running the relational MySQL database.")

    server_hw_headers = ["Server Specification", "Development / Staging Environment", "Production Server / Cloud Deployment"]
    server_hw_rows = [
        ["Host System", "Local Development PC / Workstation / VPS", "Cloud Virtual Private Server (AWS Lightsail / EC2, DigitalOcean, Vercel Edge)"],
        ["Processor (CPU)", "Dual-Core 2.0 GHz (64-bit Architecture)", "4 vCPU to 8 vCPU (Intel Xeon, AMD EPYC, or AWS Graviton processors)"],
        ["System Memory (RAM)", "4 GB RAM", "8 GB to 16 GB DDR4/DDR5 RAM"],
        ["Storage Type & Capacity", "20 GB free disk space (Solid State Drive preferred)", "50 GB to 100 GB NVMe SSD (high-speed transactional I/O)"],
        ["Network Throughput", "10 Mbps continuous broadband uplink", "100 Mbps to 1 Gbps unmetered uplink with DDoS mitigation"],
        ["Data Backup Storage", "5 GB dedicated local storage for periodic SQL dumps", "Automated daily cloud snapshot bucket (AWS S3 / Google Cloud Storage)"]
    ]
    t2 = doc.add_table(rows=len(server_hw_rows)+1, cols=3)
    format_table(t2, server_hw_headers, server_hw_rows, col_widths=[1.8, 2.3, 2.4])

    # ==============================
    # SECTION 3: SOFTWARE REQUIREMENTS
    # ==============================
    add_heading_1("3. SOFTWARE REQUIREMENTS")
    add_body_p(
        "Software requirements dictate the operating systems, execution runtimes, browsers, database management engines, "
        "and development toolchains necessary for development, execution, and user interaction."
    )

    add_heading_2("3.1 Client-Side Software Specifications")
    add_bullet("Supported Operating Systems: ", "Microsoft Windows (Windows 10, Windows 11), Apple macOS (Big Sur 11 or later), Linux distributions (Ubuntu, Fedora, Mint, Debian), Android OS (Version 9.0 Pie or later), Apple iOS / iPadOS (Version 14 or later).")
    add_bullet("Supported Web Browsers: ", "Google Chrome (v90+ recommended), Mozilla Firefox (v88+), Apple Safari (v14+ with dynamic viewport height support), Microsoft Edge (v90+), Opera (v76+), and modern mobile browsers (Chrome Android, Safari iOS, Samsung Internet).")
    add_bullet("Browser Features Required: ", "JavaScript enabled (ES2022+), WebGL support (for smooth SVG rendering), Cookie & LocalStorage support.")

    add_heading_2("3.2 Server-Side & Developer Software Specifications")
    add_bullet("Operating System: ", "Windows 10/11 Pro, Ubuntu 20.04/22.04 LTS Server, or macOS Sonoma.")
    add_bullet("Runtime Environment: ", "Node.js (Version >= 20.x LTS) with asynchronous non-blocking event loop.")
    add_bullet("Package Manager: ", "Node Package Manager (npm v10.x) or npx for dependency execution.")
    add_bullet("Web Server & Framework: ", "Next.js 16 Built-in Server with Turbopack Bundler; Nginx Reverse Proxy for production reverse-proxying and SSL termination.")
    add_bullet("Database Management System (DBMS): ", "MySQL Community Server (Version 8.0 or higher) / MariaDB (10.6+).")
    add_bullet("Database Administration Tools: ", "phpMyAdmin, MySQL Workbench, DBeaver, or TablePlus.")
    add_bullet("Version Control: ", "Git (Distributed Version Control) and GitHub Repository Management.")
    add_bullet("Integrated Development Environment (IDE): ", "Visual Studio Code (VS Code) with TypeScript, ESLint, and Tailwind CSS IntelliSense.")

    # ==============================
    # SECTION 4: TECHNOLOGY STACK
    # ==============================
    add_heading_1("4. COMPREHENSIVE TECHNOLOGY STACK")
    add_body_p(
        "The Sanjivani platform follows a modern three-tier architectural paradigm consisting of a responsive Client Tier, "
        "a Next.js Serverless API Application Tier, and a high-performance Relational Database Tier."
    )

    tech_headers = ["Tier / Layer", "Technology / Framework", "Version", "Key Function & Implementation in Project"]
    tech_rows = [
        ["Frontend Framework", "Next.js (App Router)", "16.1.1", "Powers SSR, SSG, nested page layouts, fast routing, and Turbopack bundler."],
        ["UI Component Library", "React", "19.1.0", "Core declarative component architecture, Server Components, and reactive client hooks."],
        ["Programming Language", "TypeScript", "5.9.2", "Strict type safety, self-documenting data interfaces, and compile-time error checking."],
        ["Styling & CSS", "Tailwind CSS v4 & PostCSS", "4.1.13 / 8.5", "Utility-first modern styling engine, CSS variables, and vendor auto-prefixing."],
        ["State Management", "Redux Toolkit & React-Redux", "2.8.2 / 9.2.0", "Global centralized state management for district selections, filters, and UI toggles."],
        ["Iconography & Visuals", "Lucide React & Heroicons", "0.526 / 2.2.0", "Lightweight vector icons for navigation, status indicators, and form inputs."],
        ["Animations", "Framer Motion", "12.23.22", "Production micro-animations, modal reveals, and smooth page transitions."],
        ["Backend Architecture", "Next.js Route Handlers", "16.1.1", "Serverless API endpoints in src/app/api/ for handling requests asynchronously."],
        ["Server Runtime", "Node.js", "20.x+ LTS", "Asynchronous non-blocking runtime powering serverless endpoints."],
        ["HTTP Client", "Axios & Native Fetch", "1.12.2", "Promise-based HTTP client for secure API data retrieval and payload transfer."],
        ["Database Driver", "mysql2 (Promise Pool)", "3.24.5", "High-performance connection pooling with prepared SQL statement support."],
        ["Relational Database", "MySQL Server", "8.0+", "ACID-compliant storage for issues, notices, campaigns, users, and donations."]
    ]
    t3 = doc.add_table(rows=len(tech_rows)+1, cols=4)
    format_table(t3, tech_headers, tech_rows, col_widths=[1.5, 1.8, 0.8, 2.4])

    p_spacer3 = doc.add_paragraph()
    p_spacer3.paragraph_format.space_after = Pt(6)

    add_heading_2("4.1 Database Architecture & Schema")
    add_body_p("The database is structured to support multi-faceted NGO operations. Key tables managed via `src/lib/db.ts` include:")
    add_bullet("Table `issues`: ", "Contains community problems reported by citizens. Fields: `id`, `title`, `description`, `category`, `author`, `authorAvatar`, `upvotes`, `comments`, `status` (Submitted, In-Progress, Resolved), `created_at`.")
    add_bullet("Table `notices`: ", "Stores administrative announcements, press releases, and circulars. Fields: `id`, `title`, `date_label`, `created_at`.")
    add_bullet("Table `campaigns`: ", "Stores ongoing social welfare initiatives (Urgent Medical Emergency, Child Malnutrition, Flood Relief, Tree Plantation) with goal amounts, raised amounts, and donor counts.")
    add_bullet("Table `users` & `volunteers`: ", "Tracks citizen profiles, volunteer registrations, and corporate CSR partner affiliations.")

    add_heading_2("4.2 Third-Party Services & External Integrations")
    add_bullet("SMS Gateway for OTP Verification (Fast2SMS API): ", "Direct integration with Fast2SMS Bulk V2 gateway for delivering real-time One-Time Passwords (OTPs) to Indian mobile numbers (+91).")
    add_bullet("Global SMS Gateway (Twilio Programmable SMS): ", "Configured as a fallback SMS gateway for international volunteer and donor verification.")
    add_bullet("Interactive GIS Vector Maps: ", "Hand-crafted SVG mapping components for the National India Map and Maharashtra State Map (36 districts with centroid coordinates and district profiles).")
    add_bullet("Donation Gateway Compatibility: ", "Architecture ready for seamless Razorpay / UPI / Net Banking integration with automatic Section 80G tax rebate receipt calculation.")
    add_bullet("AI Chatbot Assistant (`ChatBot.tsx`): ", "Interactive floating virtual assistant to answer community queries, provide helpline numbers, and guide users through grievance filing.")

    # =========================================================
    # SECTION 5: OTHER NECESSARY SPECIFICATIONS & NON-FUNCTIONAL
    # =========================================================
    add_heading_1("5. OTHER NECESSARY SPECIFICATIONS & NON-FUNCTIONAL REQUIREMENTS")
    add_body_p(
        "To ensure reliability, security, accessibility, and high performance in real-world scenarios, the following "
        "non-functional specifications are strictly enforced across the system."
    )

    add_heading_2("5.1 Network & Connectivity Specifications")
    add_bullet("Communication Protocols: ", "HTTP/1.1 and HTTP/2 over HTTPS secured by Transport Layer Security (TLS 1.3 encryption).")
    add_bullet("Bandwidth Requirement: ", "Minimum bandwidth of 512 Kbps ensures smooth operation in rural/semi-urban regions. 2 Mbps+ recommended for high-definition campaign galleries.")
    add_bullet("API Latency Targets: ", "Sub-150 ms response time for database read/write queries and real-time upvoting operations.")

    add_heading_2("5.2 Security Specifications")
    add_bullet("SQL Injection Immunity: ", "All database transactions execute through parameterized queries (`connection.query(sql, [values])`) via `mysql2/promise`, completely neutralizing SQL injection vulnerabilities.")
    add_bullet("Environment Variable Protection: ", "Sensitive credentials (database passwords, Fast2SMS API keys, Twilio authentication tokens) are isolated in `.env.local` and never transmitted to the client-side JavaScript bundle.")
    add_bullet("OTP Anti-Abuse & Rate Limiting: ", "One-Time Passwords expire after exactly 5 minutes (300,000 ms). Built-in 60-second cooldown timer prevents SMS flooding, and attempts are capped at 3 tries to thwart brute-force attacks.")
    add_bullet("CORS & Origin Validation: ", "Next.js Server Components isolate API endpoints from unauthorized cross-origin tampering.")

    add_heading_2("5.3 Performance & Reliability Specifications")
    add_bullet("Next.js Turbopack Optimization: ", "Sub-second Hot Module Replacement (HMR) and intelligent tree-shaking reduce client bundle footprint.")
    add_bullet("Server-Side Rendering (SSR): ", "Pre-renders critical community pages on the server, achieving a First Contentful Paint (FCP) of under 1.5 seconds.")
    add_bullet("Connection Pooling: ", "A pool of 5 connections with automatic release (`connection.release()`) prevents MySQL thread starvation during concurrent access peaks.")
    add_bullet("Asset Compression: ", "Modern WebP image encoding and vector SVGs minimize page weight and mobile data consumption.")

    add_heading_2("5.4 Usability & Cross-Platform Accessibility")
    add_bullet("Mobile-First Architecture: ", "Fluid grid design adapts dynamically across screens from 360px (compact mobile) up to 4K desktop screens.")
    add_bullet("Dynamic Viewport Units (`dvh`): ", "The mobile navigation drawer utilizes `max-h-[90dvh]` to prevent clipping caused by mobile browser address bar collapse.")
    add_bullet("Web Accessibility (a11y): ", "Semantic HTML5 landmarks (`<nav>`, `<header>`, `<main>`, `<section>`, `<footer>`), high-contrast text ratios, and accessible form labels.")

    # =========================================================
    # SECTION 6: APPROVAL & SIGN-OFF
    # =========================================================
    add_heading_1("6. DOCUMENT VERIFICATION & SIGN-OFF")
    add_body_p("This document specifies the authoritative system requirements for the Sanjivani NGO Web Platform project.")

    sign_table = doc.add_table(rows=3, cols=3)
    sign_headers = ["Role", "Name & Designation", "Signature & Date"]
    sign_rows = [
        ["Project Developer / Student", "Project Team Lead", "____________________"],
        ["Project Guide / Supervisor", "Faculty Mentor / Professor", "____________________"]
    ]
    format_table(sign_table, sign_headers, sign_rows, col_widths=[2.1, 2.3, 2.1])

    # Save the file
    output_path = r"e:\sanjivani-snp-ui\Sanjivani_System_Requirements_Specification.docx"
    doc.save(output_path)
    print(f"Document successfully created at: {output_path}")

if __name__ == "__main__":
    create_document()
