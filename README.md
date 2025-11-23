🚀 Project Camp Backend
=======================

### **A Scalable Role-Based Project Management System API**


📌 Overview
-----------

**Project Camp Backend** is a **production-ready RESTful API** built with **Node.js, Express & MongoDB**, designed to support collaborative **project, task, and team management** with **secure authentication and role-based authorization**.

This backend powers a full project management system where teams can collaborate, manage project workflows, assign tasks, track progress, and maintain structured access control.

✨ Key Features
--------------

### 🔐 **Authentication & Authorization**

*   Register, Login with **JWT Authentication**
    
*   **Email verification** with token-based validation
    
*   **Access & Refresh Token** mechanism
    
*   **Password Reset** via email
    
*   **Role-based access control**: Admin, Project Admin, Member
    

### 📁 **Project & Task Management**

*   Create, view, update & delete projects
    
*   Manage project members & roles
    
*   Create tasks with attachments
    
*   Manage subtasks and progress statuses (Todo, In Progress, Done)
    
*   Project notes for documentation
    

### 🛡️ **Security & System**

*   Secured file upload with Multer
    
*   CORS configuration
    
*   Protected route middleware
    
*   Health check endpoint
    

🧠 Tech Stack
-------------

TechnologyPurpose**Node.js**Runtime environment**Express.js**Backend framework**MongoDB + Mongoose**Database & ORM**JWT / Cookies**Authentication**Nodemailer**Email service**Multer**File uploads**bcrypt**Password hashing

📍 API Structure (Sample)
-------------------------

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML

`   POST /api/v1/auth/register        # Register user  POST /api/v1/auth/login           # Login user  GET  /api/v1/projects             # Get all projects  POST /api/v1/tasks/:projectId     # Create task in project  POST /api/v1/auth/refresh-token   # Refresh access token   `

More endpoints listed in full API documentation (coming soon).

🧪 System Roles & Permissions
-----------------------------

Feature,Admin,Project Admin,Member
Create Project,✓,✗,✗
Manage Members,✓,✗,✗
CRUD Tasks,✓,✓,✗
View Tasks,✓,✓,✓
Update Subtask Status,✓,✓,✓
Notes Management,✓,✗,✗

🎯 Success Criteria (Goals Achieved)
------------------------------------

*   Full authentication system with refresh tokens
    
*   Email-based verification & password reset flow
    
*   Modular & scalable backend architecture
    
*   Advanced RBAC security layer
    
*   Complete task and subtask hierarchy
    

🧩 Learning Highlight
---------------------

> Building this system helped me deeply understand how real-world authentication works and **why websites ask for cookie consent** — especially how cookies enable secure persistent sessions using refresh tokens. 🔐

📍 Current Status
-----------------

✔ Phase 1 Completed — Authentication, Authorization & Email Verification🔄 Phase 2 in progress — Project, Task & Notes Modules Integration

🤝 Contributing
---------------

PRs and suggestions are welcome!Feel free to open an issue or feature request.

⭐ Show Support
--------------

If you find this project helpful, please **star ⭐ the repository** — it helps a lot!

📬 Contact
----------

**Movin D’Souza**📧 Email: _(add your contact if desired)_🔗 LinkedIn: _(link here)_