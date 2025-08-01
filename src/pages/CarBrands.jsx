// src/pages/CarBrands.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import bmw from "../assets/brands/bmw.png";
import hyundai from "../assets/brands/hyundai.png";
import mercedes from "../assets/brands/mercedes.png";
import opel from "../assets/brands/opel.png";

import bmw530i from "../assets/cars/bmw/bmw 530i.jpg";
import bmw750i from "../assets/cars/bmw/bmw 750i.jpg";
import bmwx3 from "../assets/cars/bmw/bmw x3.png";
import bmwx6 from "../assets/cars/bmw/bmw x6.webp";
import accent from "../assets/cars/hyundai/accent.jpg";
import avante from "../assets/cars/hyundai/avante.jpeg";
import elantra from "../assets/cars/hyundai/elantra.webp";
import tucson from "../assets/cars/hyundai/tucson.webp";
import c180 from "../assets/cars/mercedes/c180.png";
import c200 from "../assets/cars/mercedes/c200.png";
import eclass from "../assets/cars/mercedes/e class.webp";
import glc from "../assets/cars/mercedes/glc.avif";
import astra from "../assets/cars/opel/astra.jpg";
import corsa from "../assets/cars/opel/corsa.png";
import crossland from "../assets/cars/opel/cross land.png";

function CarBrands() {
  const [selectedBrand, setSelectedBrand] = useState(null);
  const navigate = useNavigate();

  const brands = [
    {
      name: "BMW",
      logo: bmw,
      cars: [
        {
          image: bmw530i,
          name: "BMW 530i",
          price: "$35,000",
          specs: "Engine: 2.0L TwinPower Turbo, 248 hp, 8-speed automatic",
        },
        {
          image: bmw750i,
          name: "BMW 750i",
          price: "$55,000",
          specs: "Engine: 4.4L V8 TwinPower Turbo, 523 hp, xDrive",
        },
        {
          image: bmwx3,
          name: "BMW X3",
          price: "$40,000",
          specs: "Engine: 2.0L, AWD, 248 hp, spacious SUV",
        },
        {
          image: bmwx6,
          name: "BMW X6",
          price: "$60,000",
          specs: "Engine: 3.0L V6, 335 hp, luxury crossover coupe",
        },
      ],
    },
    {
      name: "Hyundai",
      logo: hyundai,
      cars: [
        {
          image: accent,
          name: "Hyundai Accent",
          price: "$15,000",
          specs: "1.6L engine, fuel-efficient, compact sedan",
        },
        {
          image: avante,
          name: "Hyundai Avante",
          price: "$16,500",
          specs: "1.6L engine, modern design, spacious interior",
        },
        {
          image: elantra,
          name: "Hyundai Elantra",
          price: "$18,000",
          specs: "2.0L engine, touchscreen, advanced safety features",
        },
        {
          image: tucson,
          name: "Hyundai Tucson",
          price: "$24,000",
          specs: "2.5L engine, AWD, perfect family SUV",
        },
      ],
    },
    {
      name: "Mercedes",
      logo: mercedes,
      cars: [
        {
          image: c180,
          name: "Mercedes C180",
          price: "$45,000",
          specs: "Engine: 1.6L Turbo, 156 hp, premium interior",
        },
        {
          image: c200,
          name: "Mercedes C200",
          price: "$48,000",
          specs: "Engine: 2.0L Turbo, 201 hp, high-end comfort",
        },
        {
          image: eclass,
          name: "Mercedes E-Class",
          price: "$60,000",
          specs: "Engine: 2.0L Turbo, luxury executive sedan",
        },
        {
          image: glc,
          name: "Mercedes GLC",
          price: "$65,000",
          specs: "Engine: 2.0L Turbo, 4MATIC, luxury compact SUV",
        },
      ],
    },
    {
      name: "Opel",
      logo: opel,
      cars: [
        {
          image: astra,
          name: "Opel Astra",
          price: "$20,000",
          specs: "1.4L Turbo, German engineering, 5-door hatchback",
        },
        {
          image: corsa,
          name: "Opel Corsa",
          price: "$18,500",
          specs: "1.2L, compact, excellent city drive",
        },
        {
          image: crossland,
          name: "Opel Crossland",
          price: "$23,000",
          specs: "1.5L diesel, high roofline, smart SUV",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black px-8 pb-8">
      <div
        className={`${
          selectedBrand
            ? "pt-12"
            : "min-h-screen flex flex-col justify-center"
        } transition-all duration-500`}
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-white mb-6">
          Explore Car Brands
        </h1>
        <p className="text-center text-gray-300 max-w-xl mx-auto mb-8">
          Click on a brand to view available cars.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mb-10 px-4">
          {brands.map((brand) => (
            <div
              key={brand.name}
              onClick={() => setSelectedBrand(brand.name)}
              className={`bg-white rounded p-4 flex items-center justify-center shadow cursor-pointer hover:scale-105 transition-transform duration-300 ${
                selectedBrand === brand.name ? "ring-4 ring-blue-500" : ""
              }`}
            >
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                className="h-16 object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {selectedBrand && (
        <div className="mt-4">
          <h2 className="text-2xl text-white font-semibold mb-4 text-center">
            {selectedBrand} Cars
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
            {brands
              .find((b) => b.name === selectedBrand)
              .cars.map((car, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded overflow-hidden shadow hover:scale-105 transition-transform duration-300 cursor-pointer"
                  onClick={() => navigate("/models/details", { state: car })}
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {car.name}
                    </h3>
                    <p className="text-blue-600 font-bold">{car.price}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CarBrands;
