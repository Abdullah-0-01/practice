import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import React from "react";

const menuItems = [
  { id: 69, name: "Chicken Shashlik With Rice", price: 600 },
  { id: 70, name: "Chicken Chilli With Rice", price: 550 },
  { id: 71, name: "Chicken Chilli Dry with Rice", price: 650 },
  { id: 72, name: "Chicken Manchurian with Rice", price: 650 },
  { id: 73, name: "Chicken Jalfrezi with Rice", price: 600 },
  { id: 74, name: "Chicken Lemon with Rice", price: 490 },
  { id: 75, name: "Chicken Garlic with Rice", price: 490 },
  { id: 76, name: "Chicken Chowmein", price: 550 },
  { id: 77, name: "Chicken Meckroni", price: 550 },
  { id: 78, name: "Chicken Fried Rice", price: 400 },
  { id: 79, name: "Vegetable Fried Rice", price: 380 },
  { id: 80, name: "Singaporean Rice", price: 580 },
  { id: 81, name: "Chicken Steak Sizzler", price: 750 },
  { id: 82, name: "Russian Salad", price: 500 },
  { id: 83, name: "Chicken Corn Soup", price: 200 },
  { id: 84, name: "Hot & Sour Soup", price: 250 },
];

const whatsappNumber = "923112588004"; // without + for wa.me link

const Page = () => {
  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-r from-[#ffcc00] via-[#ff6600] to-[#ffcc00] flex flex-col items-center py-16 px-4 min-h-screen">
        {/* Heading */}
        <h1 className="text-3xl font-bold mb-10 text-white drop-shadow-lg">
          Chinese Foods Menu
        </h1>

        {/* Menu Grid */}
        <div className="grid gap-6 w-full max-w-2xl">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-6 bg-white/90 rounded-2xl shadow-lg"
            >
              <div>
                <p className="font-extrabold text-lg text-red-800">
                  {item.name}
                </p>
                <p className="text-gray-600">Price: {item.price}/-</p>
              </div>
              <a
                href={`https://wa.me/${whatsappNumber}?text=I want to order ${encodeURIComponent(
                  item.name
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition shadow-md"
              >
                Order via WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Page;
