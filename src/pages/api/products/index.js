import dbConnect from "@/lib/mongodb";
import Product from "@/models/product";

export default async function handler(req, res) {
  await dbConnect();

  const { method } = req;
 
  switch (method) {
    case "GET":
      try {
        let products = await Product.find({});
        
        if (products.length === 0) {
          console.log("Database is empty, seeding from DummyJSON...");
          const response = await fetch('https://dummyjson.com/products');
          const data = await response.json();
          
          const productsToSeed = data.products.map(({ id, ...rest }) => rest);
          
          await Product.insertMany(productsToSeed);
          products = await Product.find({});
          console.log("Seeding complete.");
        }

        res.status(200).json({ success: true, data: products });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;

    case "POST":
      try {
        const product = await Product.create(req.body);
        res.status(201).json({ success: true, data: product });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;

    default:
      res.status(405).json({ success: false, message: `Method ${method} Not Allowed` });
      break;
  }
}
