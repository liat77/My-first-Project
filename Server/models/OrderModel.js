import mongoose from 'mongoose';


const orderSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
items: [{
product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
qty: { type: Number, default: 1, min: 1 }
}],
total: { type: Number, required: true },
status: { type: String, enum: ['new', 'paid', 'shipped'], default: 'new' }
}, { timestamps: true });


export default mongoose.model('Order', orderSchema);