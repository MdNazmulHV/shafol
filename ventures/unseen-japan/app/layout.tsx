import React from 'react';
import './globals.css';

export const metadata = {
  title: 'Unseen Japan — by Shafol Ventures',
  description: 'Explore all 47 prefectures of Japan: interactive travel map, prefecture guide, trip planner, trains, famous food, quizzes and a travel diary.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
