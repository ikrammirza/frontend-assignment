import productData from "../../data/products.json";

export default function handler(req, res) {
  try {
    res.status(200).json(productData);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
}
