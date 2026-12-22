import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';


const AddTaskForm = (props) => {

  return (
    <Box
  component="form"
  sx={{
    width: '100%',
    '& .MuiFormControl-root': { mb: 2, width: '100%' },
  }}
  onSubmit={props.submit}
>
  <div>
    <TextField
      required
      id="outlined-required"
      name="name"
      label="Exercise Name"
      value={props.formState.name}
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
      value={props.formState.muscleGroup}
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
      value={props.formState.sets}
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
      value={props.formState.reps}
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
      value={props.formState.weight}
      slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: 0, step: "any" } }}
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <TextField
      required
      name="date"
      label="Workout Date"
      value={props.formState.date}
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
      value={props.formState.notes}
      slotProps={{ inputLabel: { shrink: true } }}
      multiline
      rows={3}
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <Button
      type="submit"
      variant="contained"
      color="primary"
      sx={{
        p: 1,
        width: '100%'
      }}
    >
      {props.editingId !== null ? "Update Workout" : "Add Workout"}
    </Button>
  </div>

  {props.editingId !== null && (
    <div>
      <Button
        type="button"
        variant="outlined"
        color="primary"
        onClick={props.cancelEdit}
        sx={{
          mt: 1,
          p: 1,
          width: '100%'
        }}
      >
        Cancel
      </Button>
    </div>
  )}
</Box>

  );
};

export default AddTaskForm;