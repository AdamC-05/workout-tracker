import Task from '../components/Task';
import AddTaskForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getTasks, addTask, deleteTask, updateTask } from "../api/tasky-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function TasksPage() {

  const [taskState, setTaskState] = useState({ tasks: [] });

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

  const doneHandler = (taskIndex) => {
    const tasks = [...taskState.tasks];
    tasks[taskIndex].done = !tasks[taskIndex].done;
    updateTask(tasks[taskIndex]);
    setTaskState({ tasks });
  }

  const deleteHandler = (taskIndex) => {
    const tasks = [...taskState.tasks];
    const id = tasks[taskIndex]._id;
    tasks.splice(taskIndex, 1);
    deleteTask(id);
    setTaskState({ tasks });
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
    const newTask = await addTask(form);
    tasks.push(newTask);
    setTaskState({ tasks });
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
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default TasksPage;