import Task from '../components/Task';
import AddTaskForm from '../components/Form';
import { useState, useContext } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AuthContext } from '../contexts/authContext';
import { getTasks, addTask, deleteTask, updateTask } from "../api/tasky-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

function TasksPage() {

  const context = useContext(AuthContext);
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState(null);

  const { data: tasks = [], isPending, isError } = useQuery({
    queryKey: ['workouts', context.userName, ""],
    queryFn: () => getTasks(),
  });

  const [formState, setFormState] = useState({
    name: "",
    notes: "",
    date: "",
    muscleGroup: "Chest",
    sets: "",
    reps: "",
    weight: ""
  });

  //console.log(formState);

  const resetForm = () => {
    setEditingId(null);
    setFormState({
      name: "",
      notes: "",
      date: "",
      muscleGroup: "Chest",
      sets: "",
      reps: "",
      weight: ""
    });
  }

  const editHandler = (taskIndex) => {
    const task = tasks[taskIndex];
    setEditingId(task._id);
    setFormState({
      name: task.name,
      notes: task.notes ?? "",
      date: task.date ? task.date.slice(0, 10) : "",
      muscleGroup: task.muscleGroup,
      sets: task.sets ?? "",
      reps: task.reps ?? "",
      weight: task.weight ?? ""
    });
  }

  const deleteHandler = async (taskIndex) => {
    const id = tasks[taskIndex]._id;

    try {
      const result = await deleteTask(id);

      if (!result.ok) {
        alert("Unable to delete Workout");
        return;
      }

      if (editingId === id) {
        resetForm();
      }

      await queryClient.invalidateQueries({ queryKey: ['workouts', context.userName] });
    } catch (error) {
      console.error(error);
      alert("Unable to delete Workout");
    }
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "name":
        form.name = event.target.value;
        break;
      case "notes":
        form.notes = event.target.value;
        break;
      case "date":
        form.date = event.target.value;
        break;
      case "muscleGroup":
        form.muscleGroup = event.target.value;
        break;
      case "sets":
        form.sets = event.target.value;
        break;
      case "reps":
        form.reps = event.target.value;
        break;
      case "weight":
        form.weight = event.target.value;
        break;
      default:
        form = formState;
    }
    setFormState(form);
  }

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const form = { ...formState };

    try {
      if (editingId !== null) {
        const result = await updateTask({ ...form, _id: editingId });

        if (result.code !== 200) {
          alert(result.msg || "Unable to update Workout");
          return;
        }
      } else {
        const newTask = await addTask(form);

        if (!newTask._id) {
          alert(newTask.msg || "Unable to add Workout");
          return;
        }
      }

      await queryClient.invalidateQueries({ queryKey: ['workouts', context.userName] });
      resetForm();
    } catch (error) {
      console.error(error);
      alert("Unable to save Workout");
    }
  }

  return (
    <Container maxWidth="lg" component="main" sx={{ py: 3 }}>
      <Grid container spacing={3} alignItems="flex-start">

        {/* Task Card Grid */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 3 }}>
            My Workouts
          </Typography>

          {isPending && <Typography>Loading workouts...</Typography>}
          {isError && <Typography color="error">Unable to load workouts</Typography>}
          {!isPending && !isError && tasks.length === 0 && (
            <Typography color="text.secondary">No workouts added yet.</Typography>
          )}

          <Grid container spacing={2}>
            {tasks.map((task, index) => (
              <Task
                name={task.name}
                notes={task.notes}
                date={task.date}
                muscleGroup={task.muscleGroup}
                sets={task.sets}
                reps={task.reps}
                weight={task.weight}
                key={task._id}
                editTask={() => editHandler(index)}
                deleteTask={() => deleteHandler(index)}
              />
            ))}
          </Grid>
        </Grid>
        {/* End Task Card Grid */}

        {/* Add Task Form */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={{
            backgroundColor: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            p: 3
          }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
              {editingId !== null ? "Edit Workout" : "Add Workout"}
            </Typography>

            <AddTaskForm
              submit={formSubmitHandler}
              change={formChangeHandler}
              formState={formState}
              editingId={editingId}
              cancelEdit={resetForm}
            />
          </Box>
        </Grid>
        {/* End Add Task Form */}

      </Grid>
    </Container>
  );
}

export default TasksPage;