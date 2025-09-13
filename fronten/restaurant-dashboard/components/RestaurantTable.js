import React from "react";

const RestaurantsTable = ({ restaurants }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4 text-gray-900">Restaurants</h2>

      <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
              Name
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
              City
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
              Cuisine
            </th>
          </tr>
        </thead>
        <tbody>
          {restaurants.map((restaurant, idx) => (
            <tr
              key={restaurant.id}
              className={`${
                idx % 2 === 0 ? "bg-white" : "bg-gray-50"
              } hover:bg-blue-50 transition`}
            >
              <td className="px-4 py-2 text-sm text-gray-900 font-medium">
                {restaurant.name}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700">
                {restaurant.city || "—"}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700">
                {restaurant.cuisine}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="text-sm text-gray-500 mt-2">
        Showing {restaurants.length} results
      </p>
    </div>
  );
};

export default RestaurantsTable;
