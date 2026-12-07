 
const ListPage = async () => {
  const res = await fetch(
    'https://phi-lab-server.vercel.app/api/v1/lab/foods'
  );

  if (!res.ok) {
    throw new Error("Failed to fetch foods");
  }

  const result = await res.json();
console.log(result);
   const Data = result.data;
  return (
    <>
        <div className="container mx-auto p-5">

      <h1 className="text-3xl font-bold mb-6">
        Food List ({Data.length})
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {Data.map((food) => (
          <div
            key={food.id}
            className="border rounded-xl shadow-md overflow-hidden"
          >

            {/* Food Image */}
            <img
              src={food.image_link}
              alt={food.dish_name}
              className="w-full h-52 object-cover"
            />

            <div className="p-4">

              {/* Food Name */}
              <h2 className="text-xl font-bold mb-2">
                {food.dish_name}
              </h2>

              {/* Category */}
              <p>Category: {food.category}</p>

              {/* Price */}
              <p>Price: ৳{food.price}</p>

              {/* Rating */}
              <p>Rating: ⭐ {food.rating}</p>

              {/* Cuisine */}
              <p>Cuisine: {food.cuisine}</p>

              {/* Ingredients */}
              <h3 className="font-bold mt-3">
                Ingredients:
              </h3>

              <p className="text-sm">
                {food.main_ingredients.join(", ")}
              </p>

              {/* Nutrition */}
              <h3 className="font-bold mt-3">
                Nutrition:
              </h3>

              <p>Calories: {food.approximate_nutrition_per_serving.calories}</p>

              <p>Protein: {food.approximate_nutrition_per_serving.protein}</p>

            </div>
          </div>
        ))}

      </div>
    </div>
    </>
  );
};

export default ListPage;
