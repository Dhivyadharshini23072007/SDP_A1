# Hospital Management System - Static Demo (Homepage + Patient Registration)

This is a simple static demo implementing a hospital homepage and a patient registration form with client-side validation.

Files added:
- `index.html` - Homepage with navigation, logo, banner, services, registration form and contact info.
- `styles.css` - Styles for layout and responsive form.
- `script.js` - Client-side validation for Name, Age, Contact, and Email. On success, registrations are saved to `localStorage`.

How to run locally:
1. Open `index.html` in your browser. In PowerShell you can run:

```powershell
Start-Process "C:\Users\dhivy\OneDrive\Desktop\SDP_A1\index.html"
```

2. Fill the registration fields and submit. Validation errors will show inline.

Validation rules (client-side):
- Name: letters and spaces only, minimum 2 characters.
- Age: numeric between 0 and 120.
- Contact: 10 digits (digits only).
- Email: basic email pattern check.

Notes and next steps:
- This is purely client-side; for production you'd send the data to a secure backend and perform server-side validation as well.
- If you want, I can add server stubs (Node/Express) or convert this to a small SPA.
