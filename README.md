# 🎓 CampusConnect

CampusConnect is a real-time social networking platform built exclusively for **college-authorized students**, enabling secure, interest-based random interactions—similar to Omegle—but within a **verified academic environment**.

The platform focuses on **privacy, real-time communication, and meaningful connections**, ensuring that only authenticated college users can participate.

---

## 🚀 Features

### 🔐 Secure Authentication
- JWT-based authentication for secure session management  
- Google OAuth 2.0 login for verified college access  
- Protected routes and socket-level authorization  

### ⚡ Real-Time Communication
- Real-time random chat and direct messaging using **Socket.IO**  
- Low-latency WebSocket-based communication  

### 🎯 Interest-Based Matching
- Custom matching algorithm pairs users based on shared interests  
- Improves interaction quality compared to purely random matching  

### 🤝 Social Interaction
- Send **friend requests** after random chat sessions  
- **Direct messaging** with accepted connections  
- Persistent chat history for connected users  

### 🎥 Watch Parties & Leaderboards
- Host and join watch parties in real time  
- **Leaderboard system** ranks users based on number of watch parties hosted  
- Encourages engagement and community participation  

### 🧠 State Management
- **React + Redux** used as global state management and context provider  
- Ensures consistent state across real-time features  

---

## 🏗️ Tech Stack

### Frontend
- React  
- Redux  
- Socket.IO Client  
- JWT Authentication  
- Google OAuth  

### Backend
- Node.js  
- Express.js  
- Socket.IO  
- JWT Authentication  
- OAuth 2.0  

### Database
- MongoDB  

---

## 🧩 High-Level Architecture

1. **Authentication Layer**
   - JWT for session validation  
   - Google OAuth for secure onboarding  

2. **Matching Engine**
   - Interest-based algorithm for pairing users  

3. **Real-Time Layer**
   - Socket.IO handles random chat, direct messaging, and watch parties  

4. **Social Layer**
   - Friend requests, chat persistence, and leaderboard tracking  

---

## 🔒 Security
- JWT-protected APIs and WebSocket connections  
- OAuth-based user verification  
- Socket event validation with authenticated user context  
- Input validation and backend sanitization  

---

## 📈 Future Enhancements
- Video chat support  
- College-wise communities and clubs  
- Moderation and reporting system  
- AI-based interest refinement  
- Recommendation-based friend suggestions  

---

## 🧑‍💻 Project Motivation

Public random chat platforms often lack safety and relevance.  
CampusConnect addresses this gap by creating a **trusted, college-only ecosystem** that promotes meaningful interactions while maintaining user privacy and security.

---

## 📄 License

This project is intended for **educational and research purposes only**.  
Commercial use requires prior permission.

---
