import { useState, useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AuthContext } from '../contexts/authContext';
import { getTasks } from "../api/tasky-api";
import { Container, Typography, TextField, MenuItem, Table, TableContainer, TableHead, TableBody, TableRow, TableCell } from '@mui/material';

function FilterPage() {

  const context = useContext(AuthContext);
  const [muscleGroup, setMuscleGroup] = useState("Chest");

  const { data: tasks = [], isPending, isError } = useQuery({
    queryKey: ['workouts', context.userName, muscleGroup],
    queryFn: () => getTasks(muscleGroup),
  });

  const filterChangeHandler = (event) => {
    setMuscleGroup(event.target.value);
  }

  return (
    <Container maxWidth="md" component="main">
      <Typography variant="h5" sx={{ mb: 3 }}>
        Filter Workouts
      </Typography>

      <TextField
        select
        label="Muscle Group"
        value={muscleGroup}
        onChange={filterChangeHandler}
        sx={{ width: '30ch', mb: 3 }}
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Chest">Chest</MenuItem>
        <MenuItem value="Back">Back</MenuItem>
        <MenuItem value="Legs">Legs</MenuItem>
        <MenuItem value="Shoulders">Shoulders</MenuItem>
        <MenuItem value="Arms">Arms</MenuItem>
      </TextField>

      {isError ? (
        <Typography color="error">Unable to load workouts</Typography>
      ) : isPending ? (
        <Typography>Loading workouts...</Typography>
      ) : tasks.length === 0 ? (
        <Typography>No workouts found.</Typography>
      ) : (
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Exercise</TableCell>
                <TableCell>Muscle Group</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Sets</TableCell>
                <TableCell>Reps</TableCell>
                <TableCell>Weight (kg)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tasks.map(task => (
                <TableRow key={task._id}>
                  <TableCell>{task.name}</TableCell>
                  <TableCell>{task.muscleGroup}</TableCell>
                  <TableCell>{task.date ? task.date.slice(0, 10) : ""}</TableCell>
                  <TableCell>{task.sets}</TableCell>
                  <TableCell>{task.reps}</TableCell>
                  <TableCell>{task.weight}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}

export default FilterPage;