import Product from '../models/ProductModel.js';
import multer from 'multer';
import path from 'path';

// הגדרת אחסון תמונות בשרת
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});

export const upload = multer({ storage });

// =====================
// CRUD מוצרים
// =====================

// יצירת מוצר
export async function createProduct(req, res) {
  try {
    const { title, description, price } = req.body;

    // אם התקבלה תמונה – שמירה על הנתיב היחסי
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

    const product = await Product.create({
      title,
      description,
      price: Number(price),
      imageUrl,            // הנתיב היחסי לתמונה
    });
    res.status(201).json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

// רשימת מוצרים עם חיפוש, מיון ודפדוף
export async function listProducts(req, res) {
  try {
    const { q = '', min = '', max = '', page = 1, pageSize = 12, sort = '-createdAt' } = req.query;
    const query = {};

    if (q) {
      query.$or = [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }

    if (min || max) {
      query.price = {};
      if (min) query.price.$gte = Number(min);
      if (max) query.price.$lte = Number(max);
    }

    const skip = (Number(page) - 1) * Number(pageSize);

    const [items, total] = await Promise.all([
      Product.find(query)
        .sort(sort)
        .skip(skip)
        .limit(Number(pageSize)),
      Product.countDocuments(query)
    ]);

    res.json({ items, total, page: Number(page), pageSize: Number(pageSize) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

// קבלת מוצר לפי ID
export async function getProduct(req, res) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

// עדכון מוצר
export async function updateProduct(req, res) {
  try {
    const update = { ...req.body };

    if (req.file) {
      update.imageUrl = `/uploads/${req.file.filename}`;
    }

    const product = await Product.findOneAndUpdate(req.params.id, 
      update,
      { new: true }
    );

    if (!product) return res.status(404).json({ message: 'Product not found or not owner' });
    res.json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

// מחיקת מוצר
export async function deleteProduct(req, res) {
  try {
    const product = await Product.findOneAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found or not owner' });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}
