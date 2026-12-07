import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const WorkoutSchema = new Schema({
    name: { type: String, required: true },
    notes: String,
    date: Date,
    muscleGroup: { type: String, enum: ["Chest", "Back", "Legs", "Shoulders", "Arms"], required: true },
    sets: Number,
    reps: Number,
    weight: Number,
    created_at: Date,
    updated_at: Date,
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
});

export default mongoose.model('Workout', WorkoutSchema);