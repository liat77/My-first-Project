import mongoose from 'mongoose';


const classSchema = new mongoose.Schema({
id: { type: Number, required: true, unique: true },
name: { type: String, required: true },
coach: { type: String },
 startTime: Date,
durationMin: Number,
maxSpots: Number,
registeredUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
},
{ timestamps: true });


export default mongoose.model('Class', classSchema);