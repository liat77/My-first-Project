import Order from '../models/OrderModel.js';

// יצירת הזמנה חדשה
export async function createOrder(req, res) {
  try {
    const { items } = req.body; // צפוי להיות מערך של אובייקטים: [{ product, qty, price }]

    // בדיקה אם יש פריטים להזמנה
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'No items in the order' });
    }

    // חישוב הסכום הכולל של ההזמנה
    const total = items.reduce(
      (sum, it) => sum + (Number(it.price) * Number(it.qty || 1)),
      0
    );

    // יצירת הזמנה במסד
    const order = await Order.create({
      user: req.user._id, // המשתמש שנכנס (נדרש middleware לאימות JWT)
      items: items.map(({ product, qty }) => ({ product, qty })), // מיפוי הפריטים
      total
    });

    // מילוי שדות מקושרים (populate) כדי לקבל מידע מפורט על המשתמש והמוצרים
    const populated = await order.populate([
      { path: 'user', select: 'name' },                // שולף רק את השם של המשתמש
      { path: 'items.product', select: 'title price' } // שולף שם ומחיר של כל מוצר
    ]);

    res.status(201).json(populated); // מחזיר את ההזמנה המלאה עם פרטים
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

// הצגת ההזמנות שלי (למשתמש המחובר)
  export async function myOrders(req, res) {
  try {
    // מוצא את כל ההזמנות של המשתמש המחובר
    const orders = await Order.find({ user: req.user._id })
      .populate([{ path: 'items.product', select: 'title price' }]) // פרטי מוצרים
      .sort('-createdAt'); // מיון מההזמנה האחרונה לראשונה

    res.json(orders);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}
