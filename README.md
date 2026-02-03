# 💝 Valentine's Day Proposal App

A romantic and interactive Valentine's Day proposal app built with Next.js and Tailwind CSS, featuring the viral "Yes/No" button interaction!

## ✨ Features

- Beautiful Valentine's Day themed design
- Interactive "No" button that moves away when you try to click it
- "Yes" button grows bigger with each attempt
- "No" button gets smaller with each attempt
- Romantic celebration screen when "Yes" is clicked
- Floating heart animations
- Fully responsive design
- Mobile-friendly touch interactions

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd valentine-proposal
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the app!

## 🎯 How It Works

1. The app displays a romantic proposal card with "Yes" and "No" buttons
2. When you hover over or touch the "No" button, it moves to a random position
3. With each attempt to click "No":
   - The "No" button gets smaller
   - The "Yes" button gets bigger
   - A playful message appears
4. When "Yes" is clicked, a beautiful celebration screen appears with hearts and a sweet message

## 🎨 Customization

You can customize the messages, colors, and text in the `app/page.tsx` file:

- Edit the `messages` array to change the playful prompts
- Modify the proposal text in the main card
- Change the celebration message after clicking "Yes"
- Adjust colors in `tailwind.config.js`

## 📦 Build for Production

```bash
npm run build
npm start
```

## 💖 Tips

- Make sure to personalize the messages before proposing!
- Test on mobile devices for the best experience
- Consider deploying to Vercel for easy sharing

## 🎉 Deploy

The easiest way to deploy your Next.js app is to use [Vercel](https://vercel.com):

```bash
npm install -g vercel
vercel
```

---

Made with ❤️ for Valentine's Day
