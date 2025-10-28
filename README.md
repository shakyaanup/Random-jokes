# 😂 Random Jokes App

A fun and interactive web app built with **ReactJS** and **Tailwind CSS** that fetches and displays random jokes from an external API.  
This project demonstrates how to use **React Hooks** — particularly **`useEffect()`** and **`useState()`** — to handle data fetching, side effects, and dynamic UI updates in a modern React application.

---

## 🚀 Project Overview

The **Random Jokes App** automatically fetches a random joke when the page loads and allows users to get a new one with a single click.  
It’s simple, lightweight, and styled beautifully using **Tailwind CSS**.

### 🧩 Key Features
- Fetches jokes from the [Official Joke API](https://official-joke-api.appspot.com/random_joke)
- Uses React Hooks (`useState`, `useEffect`) for state and side-effect management
- Displays loading states while fetching new jokes
- Includes a clean, modern UI built with Tailwind CSS
- Responsive and works on mobile, tablet, and desktop

---

## 🧠 React Concepts Covered

This project focuses on understanding and applying the following React topics:

| Concept | Description |
|----------|--------------|
| **`useState()`** | Manages component state — here used for storing jokes and loading state. |
| **`useEffect()`** | Handles side effects — used to fetch jokes after the component mounts. |
| **Event Handling** | Handles button clicks to fetch new jokes. |
| **Conditional Rendering** | Displays a loading message or the joke based on state. |
| **Fetching APIs** | Uses the `fetch()` method to retrieve data from an external API. |

---

## 🧱 What I Learned

Through this project, I learned how to:

- Use **`useEffect()`** to run code after the component renders (like fetching data when the app loads)
- Manage component data using **`useState()`**
- Build a **clean and responsive UI** quickly using **Tailwind CSS**
- Handle **asynchronous operations** in React with `async/await`
- Improve user experience by showing a **loading state**
- Understand the **React rendering flow** and dependency arrays in `useEffect()`

---

## 🛠️ Technologies Used

- **ReactJS** (Functional Components + Hooks)
- **Tailwind CSS** for styling
- **JavaScript (ES6+)**
- **Fetch API**

---

## ⚙️ How to Run the Project

Follow these steps to set up and run the app locally:

```bash
# 1️⃣ Clone the repository
git clone https://github.com/your-username/random-jokes-app.git

# 2️⃣ Navigate into the project folder
cd random-jokes-app

# 3️⃣ Install dependencies
npm install

# 4️⃣ Start the development server
npm start
