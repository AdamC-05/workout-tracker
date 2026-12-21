import express from 'express';
import Workout from './workoutModel.js';
import asyncHandler from 'express-async-handler';

const router = express.Router();

// Get a user's tasks
router.get('/', async (req, res) => {
    const filter = { userId: `${req.user._id}` };

    if (typeof req.query.muscleGroup === "string" && req.query.muscleGroup !== "") {
        filter.muscleGroup = req.query.muscleGroup;
    }

    const tasks = await Workout.find(filter);
    res.status(200).json(tasks);
});

// create a task
router.post('/', asyncHandler(async (req, res) => {
    const newWorkout = req.body;
    newWorkout.userId = req.user._id;
    const task = await Workout(newWorkout).save();
    res.status(201).json(task);
}));


// Update Workout
router.put('/:id', async (req, res) => {
    const { name, notes, date, muscleGroup, sets, reps, weight } = req.body;

    const result = await Workout.updateOne({
        _id: req.params.id,
        userId: req.user._id,
    }, {
        $set: { name, notes, date, muscleGroup, sets, reps, weight }
    }, { runValidators: true });

    if (result.matchedCount) {
        res.status(200).json({ code: 200, msg: 'Workout Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Workout' });
    }
});

// Delete Workout
router.delete('/:id', async (req, res) => {
    const result = await Workout.deleteOne({
        _id: req.params.id,
        userId: req.user._id,
    });

    if (result.deletedCount) {
        res.status(204).send();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Workout' });
    }
});

export default router;