use("cars");
// db.cars.insertMany([
//   { make: "Toyota", model: "Camry", year: 2020, price: 24000 },
//   { make: "Honda", model: "Accord", year: 2019, price: 22000 },
//   { make: "Ford", model: "Mustang", year: 2021, price: 26000 },
//   { make: "Chevrolet", model: "Malibu", year: 2018, price: 21000 },
//   { make: "Nissan", model: "Altima", year: 2020, price: 23000 }
// ]);
db.cars.deleteMany({price: {$lte: 22000}});

db.cars.find({ price: { $gte: 22000 } }   // filter condition
).sort(
  { price: 1 }                 // 1 = ascending, -1 = descending
)
