# Pixell River Employee Directory

A full-stack employee directory for Pixell River Financial. The frontend is built with React, the backend is built with Express and a PostgreSQL database, and Clerk handles login.

## Lab 5.2: Role-Based Authorization

### What change I wanted to make

Before this lab, any logged-in user could add employees and roles, but nobody could edit or delete them, even when there was a mistake. I wanted to add roles to my app so that only Administrators can edit or delete entries. Everyone can still view the lists, and any logged-in user can still add new ones.

### What tools I used to make this change

I mainly used Clerk Organizations. In the Clerk Dashboard, I created an organization called Pixell River and made one account an Admin and another a Member. In my backend, I added a check that blocks non-Admins from editing or deleting. In my frontend, I used Clerk to show the Edit and Delete buttons only to Admins.

### How this change affects the user experience

Now the app changes depending on who is logged in. Visitors can still view everything, and members can still add new entries. Admins see Edit and Delete buttons next to each entry. Edit opens a small form with the current info filled in, and Delete asks for confirmation first so nothing gets removed by accident.

### How this change affects my understanding of the app

This lab helped me understand the difference between authentication and authorization. Authentication checks who you are, and authorization checks what you are allowed to do. I also learned that in Clerk, roles belong to a user inside an organization. Most importantly, I learned that hiding buttons is not enough, and the real check must happen on the backend.
