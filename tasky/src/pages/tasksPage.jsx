import Task from '../components/Task';
import AddTaskForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getTasks, addTask, deleteTask, updateTask } from "../api/tasky-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function TasksPage() {

  const [taskState, setTaskState] = useState({ tasks: [] });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    getTasks().then(tasks => {
      setTaskState({ tasks: tasks });
    });
  }, []);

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
    const task = taskState.tasks[taskIndex];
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

  const deleteHandler = (taskIndex) => {
    const tasks = [...taskState.tasks];
    const id = tasks[taskIndex]._id;
    tasks.splice(taskIndex, 1);
    deleteTask(id);
    setTaskState({ tasks });

    if (editingId === id) {
      resetForm();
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
    const tasks = taskState.tasks ? [...taskState.tasks] : [];
    const form = { ...formState };

    try {
      if (editingId !== null) {
        const result = await updateTask({ ...form, _id: editingId });

        if (result.code !== 200) {
          alert(result.msg || "Unable to update Workout");
          return;
        }

        const updatedTasks = tasks.map(task =>
          task._id === editingId ? { ...task, ...form } : task
        );
        setTaskState({ tasks: updatedTasks });
      } else {
        const newTask = await addTask(form);

        if (!newTask._id) {
          alert(newTask.msg || "Unable to add Workout");
          return;
        }

        tasks.push(newTask);
        setTaskState({ tasks });
      }

      resetForm();
    } catch (error) {
      console.error(error);
      alert("Unable to save Workout");
    }
  }

  return (
    <>
      {/* Task Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {taskState.tasks.map((task, index) => (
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
      </Container>
      {/* End Task Card Grid */}

      {/* Footer - Add Task Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          <AddTaskForm
            submit={formSubmitHandler}
            change={formChangeHandler}
            formState={formState}
            editingId={editingId}
            cancelEdit={resetForm}
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default TasksPage;