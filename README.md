# 🏡 VastuSpaze – Home Renovation Website

## 😁Live Here
https://vastuspaze-react01.netlify.app/

A modern, fully responsive React web application for showcasing home renovation and interior design services.  
Built with **React**, **Tailwind CSS**, and **Remix Icons**, this website features smooth transitions, dynamic components, and a clean, minimal UI.

---

## 🚀 Features

- 🎨 **Modern & Responsive Design** – Works seamlessly on desktop, tablet, and mobile.  
- 🧭 **Smooth Navigation** – Interactive Navbar with mobile toggle menu.  
- 🏠 **Hero Section** – Eye-catching introduction with title, subtitle, and hero image.  
- 🧱 **About Section** – Overview of your brand and what you do.  
- 🛠️ **Services Section** – Details of renovation services with alternating layout.  
- 💼 **Portfolio** – Displays completed projects in a responsive grid.  
- 💬 **Reviews** – Client testimonials with profile pictures and titles.  
- 📞 **Contact Section** – Includes phone, email, and address information.  
- 🔗 **Footer** – Social media links with copyright notice.

---

## 🧩 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **React** | Front-end framework |
| **Tailwind CSS** | Styling and responsive layout |
| **Remix Icons** | Beautiful icon set |
| **Vite / CRA** | (Depending on setup) Front-end build tool |

---

## 📁 Folder Structure

```
src/
├── assets/
│   ├── logo.webp
│   ├── about.webp
│   └── (other images)
│
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Portfolio.jsx
│   ├── Reviews.jsx
│   ├── ContactUs.jsx
│   └── Footer.jsx
│
├── constants/
│   └── index.js   // Contains static data like HERO_CONTENT, SERVICES_CONTENT, REVIEWS, etc.
│
└── App.jsx
```

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally:

```bash
# Clone the repository
git clone https://github.com/AnujBanote

# Navigate into the project folder
cd vastuspaze

# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open your browser and visit:  
👉 **http://localhost:5173** (or the port shown in your terminal)

---

## 🖼️ Components Overview

### 🔹 Navbar
Responsive navigation bar with logo and mobile toggle menu.

### 🔹 Hero
Large banner section with main title, subtitle, and hero image.

### 🔹 About
Informational section with an image and detailed company description.

### 🔹 Services
Displays renovation services with alternating image and text layout.

### 🔹 Portfolio
Grid of past projects with hover effects and detailed descriptions.

### 🔹 Reviews
Client testimonials including names, roles, and profile images.

### 🔹 Contact Us
Contact details with phone, email, and address icons.

### 🔹 Footer
Social media links (Facebook, Twitter, Instagram) and copyright line.

---

## 🧑‍💻 Customization

All text and images can be easily updated by editing the `constants/index.js` file.

Example:

```js
export const HERO_CONTENT = {
  title: "Transform Your Space",
  subtitle: "Elegant designs for modern living",
  image: "path_to_image.webp"
};
```

Update similar constants for services, portfolio, reviews, and contact details.

---

## 📦 Build for Production

When you’re ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `/dist` folder, which you can deploy to any hosting platform such as **Vercel**, **Netlify**, or **GitHub Pages**.

---

## 🌟 Made with Love

**Anuj Banote**  
💼 GitHub: [github.com/AnujBanote](https://github.com/Anujbanote)  
✉️ Email: banoteanuj999@gmail.com  
📍 Built with ❤️ using React & Tailwind CSS

---

## 🏷️ Keywords

`React` · `Tailwind CSS` · `Remix Icons` · `Responsive Design` · `Home Renovation` · `Portfolio Website` · `Modern UI`
