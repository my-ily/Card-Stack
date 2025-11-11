// App.jsx
import React from "react";
import Stack from "./Stack";

export default function App() {
  const images = [
    { id: 1, img: "https://i.pinimg.com/736x/ed/85/7e/ed857eef0b085d7fa914398e3a4fbff3.jpg" },
    { id: 2, img: "https://i.pinimg.com/1200x/86/08/11/8608115cacaeef5f50a4d2bb9d6b6a16.jpg" },
    { id: 3, img: "https://i.pinimg.com/1200x/95/fc/90/95fc90c468d80335dca19bec7f843890.jpg" },
        { id: 5, img: "https://i.pinimg.com/736x/a4/23/1f/a4231fcfa65beb2df8b5abf65b2b2959.jpg" },
    { id: 4, img: "https://preview.redd.it/toji-or-maki-v0-wjle2uyc7dsd1.jpeg?auto=webp&s=baaa9ffd8a74c8c12dc18edbae0396b459c73967" }
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#1b193d"
      }}
    >
      <Stack
        randomRotation={true}
        sensitivity={180}
        sendToBackOnClick={false}
        cardDimensions={{ width: 430, height: 600 }}
        cardsData={images}
      />
    </div>
  );
}
