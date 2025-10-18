import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Class from './models/class.js'; // המודל שלך

dotenv.config();

// רשימת הקורסים להוספה למסד
const classes = [
  { id: 1, name: 'Swimming class for children', coach: 'Dani Cohen / Shilat Trabelsi' },
  { id: 2, name: 'Swimming class for youth', coach: 'Avraham Asraf / Sara Levi' },
  { id: 3, name: 'Swimming class for adult', coach: 'Yossi Mizrachi / Rivka Maymon' },
  { id: 4, name: 'Competitive swimming', coach: 'Daniel Kablan / Noa Azulay' },
  { id: 5, name: 'Adult swimming training', coach: 'David Elbaz / Avigail Atia' },
  { id: 6, name: 'Hydrotherapy class', coach: 'Yakov Amar / Naomi Sultan' },
];

// פונקציה שמחברת למסד ומבצעת את ה-Seed
async function seedClasses() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // מוחק את כל הקורסים הקיימים
    await Class.deleteMany();
    console.log('Deleted old classes');

    // מכניס את הרשימה החדשה
    await Class.insertMany(classes);
    console.log('Classes seeded successfully');

    process.exit();
  } catch (err) {
    console.error('Error seeding classes:', err);
    process.exit(1);
  }
}

// הרצת הפונקציה
seedClasses();
