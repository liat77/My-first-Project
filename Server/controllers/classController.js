import Class from '../models/ClassModel.js';

// רשימת קורסים התחלתית
const defaultClasses = [
  { id: 1, name: 'Swimming class for children', coach: 'Dani Cohen / Shilat Trabelsi' },
  { id: 2, name: 'Swimming class for youth', coach: 'Avraham Asraf / Sara Levi' },
  { id: 3, name: 'Swimming class for adult', coach: 'Yossi Mizrachi / Rivka Maymon' },
  { id: 4, name: 'Competitive swimming', coach: 'Daniel Kablan / Noa Azulay' },
  { id: 5, name: 'Adult swimming training', coach: 'David Elbaz / Avigail Atia' },
  { id: 6, name: 'Hydrotherapy class', coach: 'Yakov Amar / Naomi Sultan' },
];

// אתחול מסד הנתונים עם קורסים התחלתיים
export async function seedClasses() {
  try {
    const count = await Class.countDocuments();
    if (count === 0) {
      await Class.insertMany(defaultClasses);
      console.log('Default classes inserted into the database.');
    }
  } catch (e) {
    console.error('Error seeding classes:', e.message);
  }
}

// GET כל הקורסים עם חיפוש
export async function listClasses(req, res) {
  try {
    const { q = '' } = req.query;
    const query = {};
    if (q) {
      query.$or = [
        { name: { $regex: q, $options: 'i' } },
        { coach: { $regex: q, $options: 'i' } }
      ];
    }
    const items = await Class.find(query);
    res.json(items);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

// GET כל הקורסים (ללא חיפוש)
export async function getAllClass(req, res) {
  try {
    const classes = await Class.find();
    res.json(classes);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

// GET קורס לפי מזהה מספרי
export async function getClassById(req, res) {
  try {
    const { id } = req.params;
    const foundClass = await Class.findOne({ id: Number(id) }); // <--- חיפוש לפי id מספרי
    if (!foundClass) return res.status(404).json({ message: 'Class not found' });
    res.json(foundClass);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}


// POST – יצירת קורס חדש (רק מנהל)
export async function createClass(req, res) {
  try {
    const newClass = await Class.create(req.body);
    res.status(201).json(newClass);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

// PUT – עדכון קורס לפי מזהה מספרי (רק מנהל)
export async function updateClass(req, res) {
  try {
    const { id } = req.params;
    const updatedClass = await Class.findOneAndUpdate(
      { id: Number(id) },
      req.body,
      { new: true }
    );
    if (!updatedClass) return res.status(404).json({ message: 'Class not found' });
    res.json(updatedClass);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

// DELETE – מחיקת קורס לפי מזהה מספרי (רק מנהל)
export async function deleteClass(req, res) {
  try {
    const { id } = req.params;
    const deletedClass = await Class.findOneAndDelete({ id: Number(id) });
    if (!deletedClass) return res.status(404).json({ message: 'Class not found' });
    res.json({ message: 'Class deleted successfully' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}
