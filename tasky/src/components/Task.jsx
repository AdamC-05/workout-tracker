import React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

const Task = (props) => {

  return (
    <Grid
      key={props.id}
      size={{ xs: 12, md: 4 }}
    >
      <Card
        sx={{
          backgroundColor: 'lightblue',
          padding: '20px'
        }}
      >
        <CardHeader
          title={props.name}
          sx={{
            backgroundColor: 'white',
            borderRadius: '3px',
            padding: '20px',
            textAlign: 'center'
          }}
        />

        <CardContent>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'baseline',
              mb: 2,
              padding: '20px'
            }}
          >
            <Typography
              component="p"
              variant="subtitle2"
              color="text.primary"
            >
              Date: {props.date ? props.date.slice(0, 10) : ""}
            </Typography>
          </Box>

          <Typography>
            Muscle Group: {props.muscleGroup}
          </Typography>

          <Typography>
            Sets: {props.sets}
          </Typography>

          <Typography>
            Reps: {props.reps}
          </Typography>

          <Typography>
            Weight: {props.weight} kg
          </Typography>

          <Typography
            component="p"
            variant="subtitle1"
            align="center"
            sx={{ fontStyle: 'italic' }}
          >
            {props.notes}
          </Typography>
        </CardContent>

        <CardActions
          sx={{
            justifyContent: 'space-between',
            padding: '20px'
          }}
        >
          <Button
            variant="contained"
            size="small"
            color="primary"
            onClick={props.editTask}
          >
            Edit
          </Button>

          <Button
            variant="contained"
            size="small"
            color="error"
            onClick={props.deleteTask}
          >
            Delete
          </Button>
        </CardActions>
      </Card>
    </Grid>
  );
};

export default Task;