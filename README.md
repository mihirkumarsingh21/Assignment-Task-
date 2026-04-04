🏌️ Golf Charity Subscription Platform - Backend

A scalable backend API built with Node.js, Express, PostgreSQL, and Prisma.
This platform allows users to participate in number-based draws, win rewards, and contribute a percentage to charities .
All APIs are tested using Postman.

---

✨ Features

✅ User Authentication (Register, Login, Email Verify, Reset Password)  
✅ Secure JWT Authentication (Cookie-based)  
✅ Email System (Verification & Password Reset Templates)  
✅ Draw System (Random Number Generation)  
✅ Score System (User number selection & history)  
✅ Winner Logic (3, 4, 5 match based rewards)  
✅ Charity System (Select charity + contribution %)  
✅ Dashboard-ready APIs (Scores, Results, Winners)  
✅ Input Validation using Joi  
✅ API Testing with Postman  

---

🏆 Winning System

🎯 Match user numbers with draw numbers:

🥉 3 Matches → Small Win  
🥈 4 Matches → Medium Win  
🥇 5 Matches → Jackpot  

---

❤️ Charity System

- Users can select a charity  
- Minimum contribution: 10%  
- Predefined charity list (seeded data)  
- User charity tracking supported  

---

🛠️ Tech Stack

| Technology | Usage |
|-----------|------|
| Node.js | Runtime Environment |
| Express.js | Web Framework |
| TypeScript | Language |
| PostgreSQL | Database |
| Prisma ORM | Database ORM |
| JWT | Authentication |
| bcrypt | Password Hashing |
| Joi | Validation |
| Nodemailer | Email Service |
| Postman | API Testing |

---

📌 API Routes

👤 Auth Routes  
- Register User  
- Login User  
- Verify Email  
- Forgot Password  
- Reset Password  
- Logout  

🎯 Draw Routes  
- Run Draw  
- Check Result  

📊 Score Routes  
- Add Score  
- Get Scores  

❤️ Charity Routes  
- Get All Charities  
- Get Charity by ID  
- Select Charity  
- Get User Charity  

---

📸 Screenshots

📂 Project Structure  

<img width="1358" height="717" alt="Screenshot 2026-04-04 084330" src="https://github.com/user-attachments/assets/8d5896cb-e4ca-41b8-9601-42ec6d944191" />
<img width="1364" height="723" alt="Screenshot 2026-04-04 091830" src="https://github.com/user-attachments/assets/c828b361-4951-4899-9e2f-280c56f15f99" />


---

👤 User Authentication  

Register User  

<img width="1362" height="723" alt="Screenshot 2026-04-04 084725" src="https://github.com/user-attachments/assets/225481d3-5635-455a-9b32-7f7c4184347c" />

---

📧 Email Verification Token

<img width="1027" height="445" alt="Screenshot 2026-04-04 085751" src="https://github.com/user-attachments/assets/5f2cdced-ec60-4f46-a2c2-938099635f7a" />

---

Login User  

<img width="1362" height="711" alt="Screenshot 2026-04-04 090041" src="https://github.com/user-attachments/assets/4f9bf2a4-c18c-4064-995e-1c30ab712785" />


---

📧 Email Verification  

Verify Email  


<img width="1031" height="358" alt="Screenshot 2026-04-04 085656" src="https://github.com/user-attachments/assets/b1d4c586-70dc-42c5-8703-8c18e616578d" />

---

✉️ Password Reset Email  

<img width="1355" height="715" alt="Screenshot 2026-04-04 090320" src="https://github.com/user-attachments/assets/f681f1f0-368b-4b5c-86a0-f81fb2870696" />
<img width="1023" height="552" alt="Screenshot 2026-04-04 090411" src="https://github.com/user-attachments/assets/52f6ccd8-73d0-483c-99f6-34bb6e953e34" />
<img width="1364" height="705" alt="Screenshot 2026-04-04 090457" src="https://github.com/user-attachments/assets/5b2d41ad-946f-4d5e-86ab-53c31ec32965" />


---

🎯 Draw System  

Run Draw  

<img width="1365" height="724" alt="Screenshot 2026-04-04 090539" src="https://github.com/user-attachments/assets/3759e8da-e468-4cd4-949e-2b4a40b7c41f" />

Draw History

<img width="1359" height="719" alt="Screenshot 2026-04-04 090717" src="https://github.com/user-attachments/assets/df1d5103-e230-4bc7-96c4-165670114894" />


---

📊 Score System  

Add Score  

<img width="1365" height="719" alt="Screenshot 2026-04-04 090918" src="https://github.com/user-attachments/assets/3aa16630-528c-480b-a1c5-f2d805136a93" />


Get Scores  

<img width="1362" height="717" alt="Screenshot 2026-04-04 091007" src="https://github.com/user-attachments/assets/f0792851-c8f0-4916-9d46-07dac3ed4ff7" />

Winner History

<img width="1354" height="714" alt="Screenshot 2026-04-04 091058" src="https://github.com/user-attachments/assets/08a730a6-9bb7-4bc8-8196-df63703e4e65" />

---

Summary DashBoard 

<img width="1363" height="725" alt="Screenshot 2026-04-04 091548" src="https://github.com/user-attachments/assets/628857b6-5507-4cf8-b6cb-566c16b9961d" />

---

❤️ Charity System  

Create Charity

<img width="1365" height="724" alt="Screenshot 2026-04-04 091402" src="https://github.com/user-attachments/assets/4bda14d3-5765-4cf1-a00d-1fe3ba89cacc" />


Get Charities  

<img width="1359" height="726" alt="Screenshot 2026-04-04 091202" src="https://github.com/user-attachments/assets/4780b55b-b0c0-4e7d-91fc-3e56c4416ce1" />


Select Charity 

<img width="1359" height="717" alt="Screenshot 2026-04-04 091310" src="https://github.com/user-attachments/assets/f2f1c821-3fce-4e17-8354-68d8cd814d1b" />




---

🗄️ Database (PostgreSQL / Prisma Studio)

Users Table  

<img width="1365" height="638" alt="Screenshot 2026-04-04 092139" src="https://github.com/user-attachments/assets/9ee6d2be-a6b2-4889-bf33-02a484afd878" />


Draw Table  

<img width="1365" height="636" alt="Screenshot 2026-04-04 092231" src="https://github.com/user-attachments/assets/d87db76a-ec8d-40da-a6db-93e1e667049f" />


Winner Table  

<img width="1358" height="644" alt="Screenshot 2026-04-04 092301" src="https://github.com/user-attachments/assets/5a75dde5-d598-4c15-a847-0613d14de0e6" />


Charity Table  

<img width="1362" height="638" alt="Screenshot 2026-04-04 092338" src="https://github.com/user-attachments/assets/cdf20957-9e88-46c1-b661-8f96c4efd57a" />



---

⚙️ Setup Instructions

```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.example .env

# Generate Prisma Client
npx prisma generate

# Push database schema
npx prisma db push

# Run seed (optional)
npx prisma db seed

# Start server
npm run dev
