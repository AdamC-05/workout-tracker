import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const WorkoutSchema = new Schema({
    name: { type: String, required: true },
    notes: String,
    date: { type: Date, required: true },
    muscleGroup: { type: String, enum: ["Chest", "Back", "Legs", "Shoulders", "Arms"], required: true },
    sets: { type: Number, required: true, min: 1 },
    reps: { type: Number, required: true, min: 1 },
    weight: { type: Number, required: true, min: 0 },
    created_at: Date,
    updated_at: Date,
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
});

// Check that workout date is not in the future
const dateValidator = (date) => {
    return date <= new Date();
};

WorkoutSchema.path("date").validate(dateValidator, "Workout date cannot be in the future.");

// Check that sets and reps are whole numbers
const numberValidator = (number) => {
    return Number.isInteger(number);
};

WorkoutSchema.path("sets").validate(numberValidator, "Sets must be a whole number.");
WorkoutSchema.path("reps").validate(numberValidator, "Reps must be a whole number.");

export default mongoose.model('Workout', WorkoutSchema);