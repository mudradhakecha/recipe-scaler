"use client";

import { useState } from "react";

export default function Home() {
  const [originalServings, setOriginalServings] = useState(10);
  const [desiredServings, setDesiredServings] = useState(24);

  const [ingredients, setIngredients] = useState([
    { name: "Flour", amount: 500, unit: "g" },
    { name: "Sugar", amount: 200, unit: "g" },
    { name: "Butter", amount: 150, unit: "g" },
    { name: "Chocolate Chips", amount: 100, unit: "g" },
  ]);

  const scaleFactor =
    originalServings > 0 ? desiredServings / originalServings : 0;

  const convertUnit = (amount: number, unit: string) => {
    switch (unit.toLowerCase()) {
      case "g":
        return {
          amount: (amount * 0.035274).toFixed(2),
          unit: "oz",
        };
      case "oz":
        return {
          amount: (amount / 0.035274).toFixed(2),
          unit: "g",
        };
      case "ml":
        return {
          amount: (amount / 240).toFixed(2),
          unit: "cups",
        };
      case "cups":
        return {
          amount: (amount * 240).toFixed(2),
          unit: "ml",
        };
      default:
        return {
          amount: amount.toFixed(2),
          unit,
        };
    }
  };

  const addIngredient = () => {
    setIngredients([
      ...ingredients,
      {
        name: "",
        amount: 0,
        unit: "g",
      },
    ]);
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const resetRecipe = () => {
    setOriginalServings(10);
    setDesiredServings(24);

    setIngredients([
      { name: "Flour", amount: 500, unit: "g" },
      { name: "Sugar", amount: 200, unit: "g" },
      { name: "Butter", amount: 150, unit: "g" },
      { name: "Chocolate Chips", amount: 100, unit: "g" },
    ]);
  };

  return (
    <main className="min-h-screen bg-orange-50 p-8 flex justify-center items-center">
      <div className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-4xl">

        <h1 className="text-4xl font-bold text-center text-orange-600">
          🍪 Recipe Scaler & Converter
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Scale recipes and convert measurements instantly.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <div>
            <label className="font-semibold">
              Original Servings
            </label>

            <input
              type="number"
              value={originalServings}
              onChange={(e) =>
                setOriginalServings(Number(e.target.value))
              }
              className="w-full mt-2 border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="font-semibold">
              Desired Servings
            </label>

            <input
              type="number"
              value={desiredServings}
              onChange={(e) =>
                setDesiredServings(Number(e.target.value))
              }
              className="w-full mt-2 border rounded-xl p-3"
            />
          </div>

        </div>

        <div className="mt-10">

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">
              Ingredients
            </h2>

            <button
              onClick={addIngredient}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl"
            >
              + Add
            </button>
          </div>

          <div className="space-y-4">

            {ingredients.map((ingredient, index) => (

              <div
                key={index}
                className="grid grid-cols-12 gap-3 items-center"
              >

                <input
                  className="border rounded-xl p-2 col-span-4"
                  value={ingredient.name}
                  placeholder="Ingredient"
                  onChange={(e) => {
                    const updated = [...ingredients];
                    updated[index].name = e.target.value;
                    setIngredients(updated);
                  }}
                />

                <input
                  type="number"
                  className="border rounded-xl p-2 col-span-3"
                  value={ingredient.amount}
                  onChange={(e) => {
                    const updated = [...ingredients];
                    updated[index].amount = Number(e.target.value);
                    setIngredients(updated);
                  }}
                />

                <input
                  className="border rounded-xl p-2 col-span-2"
                  value={ingredient.unit}
                  onChange={(e) => {
                    const updated = [...ingredients];
                    updated[index].unit = e.target.value;
                    setIngredients(updated);
                  }}
                />

                <button
                  onClick={() => removeIngredient(index)}
                  className="bg-red-500 text-white rounded-xl p-2 col-span-3"
                >
                  Remove
                </button>

              </div>

            ))}

          </div>

        </div>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Scaled Results
        </h2>

        <div className="space-y-3">

          {ingredients.map((ingredient, index) => {
            const scaled = ingredient.amount * scaleFactor;
            const converted = convertUnit(scaled, ingredient.unit);

            return (
              <div
                key={index}
                className="border rounded-xl p-4 flex justify-between"
              >
                <span>{ingredient.name || "Unnamed Ingredient"}</span>

                <span className="font-bold text-orange-600">
                  {scaled.toFixed(1)} {ingredient.unit}
                  {"  "}
                  ({converted.amount} {converted.unit})
                </span>
              </div>
            );
          })}

        </div>

       <button
  onClick={resetRecipe}
  className="mt-8 w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-xl"
>
  Reset Recipe
</button>

{/* Footer */}
<div className="mt-10 border-t pt-6 text-center">

  <h3 className="text-lg font-semibold text-gray-700">
    👨‍💻 Built by Mudra Dhakecha
  </h3>

  <p className="text-gray-500">
    📧 mudradhakecha@gmail.com
  </p>

  <button
    onClick={() => window.open("https://digitalheroesco.com/", "_blank")}
    className="mt-5 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl font-semibold transition"
  >
    🚀 Built for Digital Heroes
  </button>

</div>

</div>
</main>
  );
}