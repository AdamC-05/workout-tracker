import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';


const AddTaskForm = (props) => {

  return (
    <Box
  component="form"
  sx={{
    '& .MuiOutlinedInput-root': { m: 1, width: '30ch' },
  }}
  onSubmit={props.submit}
>
  <div>
    <TextField
      required
      id="outlined-required"
      name="name"
      label="Exercise Name"
      slotProps={{ inputLabel: { shrink: true } }}
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <TextField
      select
      required
      name="muscleGroup"
      label="Muscle Group"
      defaultValue="Chest"
      onChange={(event) => props.change(event)}
    >
      <MenuItem value="Chest">Chest</MenuItem>
      <MenuItem value="Back">Back</MenuItem>
      <MenuItem value="Legs">Legs</MenuItem>
      <MenuItem value="Shoulders">Shoulders</MenuItem>
      <MenuItem value="Arms">Arms</MenuItem>
    </TextField>
  </div>

  <div>
    <TextField
      required
      name="sets"
      label="Sets"
      type="number"
      slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: 1 } }}
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <TextField
      required
      name="reps"
      label="Reps"
      type="number"
      slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: 1 } }}
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <TextField
      required
      name="weight"
      label="Weight (kg)"
      type="number"
      slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: 0, step: "any" } }}
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <TextField
      required
      name="date"
      label="Workout Date"
      slotProps={{ inputLabel: { shrink: true } }}
      type="date"
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <TextField
      name="notes"
      id="outlined-multiline-static"
      label="Notes"
      slotProps={{ inputLabel: { shrink: true } }}
      multiline
      rows={4}
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <Button
      type="submit"
      variant="contained"
      color="primary"
      sx={{
        m: 1,
        p: 1,
        width: '95%'
      }}
    >
      Add Workout
    </Button>
  </div>
</Box>

  );
};

export default AddTaskForm;