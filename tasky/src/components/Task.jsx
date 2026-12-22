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
      size={{ xs: 12, sm: 6 }}
    >
      <Card
        elevation={0}
        sx={{
          backgroundColor: 'white',
          border: '1px solid #e2e8f0',
          borderTop: '4px solid #1976d2',
          borderRadius: '12px',
          padding: '10px',
          height: '100%',
          boxSizing: 'border-box'
        }}
      >
        <CardHeader
          title={props.name}
          subheader={props.muscleGroup}
          sx={{
            padding: '16px'
          }}
        />

        <CardContent>
          <Typography
            component="p"
            variant="subtitle2"
            color="text.secondary"
            sx={{ mb: 2 }}
          >
            {props.date ? props.date.slice(0, 10) : ""}
          </Typography>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              backgroundColor: '#f1f5f9',
              borderRadius: '8px',
              textAlign: 'center',
              padding: '12px',
              gap: 1
            }}
          >
            <Box>
              <Typography variant="caption" color="text.secondary">
                Sets
              </Typography>
              <Typography variant="h6" fontWeight="bold">
                {props.sets}
              </Typography>
            </Box>

            <Box>
              <Typography variant="caption" color="text.secondary">
                Reps
              </Typography>
              <Typography variant="h6" fontWeight="bold">
                {props.reps}
              </Typography>
            </Box>

            <Box>
              <Typography variant="caption" color="text.secondary">
                Weight
              </Typography>
              <Typography variant="h6" fontWeight="bold">
                {props.weight} kg
              </Typography>
            </Box>
          </Box>

          <Typography
            component="p"
            variant="subtitle1"
            sx={{ fontStyle: 'italic', mt: 2 }}
          >
            {props.notes}
          </Typography>
        </CardContent>

        <CardActions
          sx={{
            justifyContent: 'space-between',
            padding: '16px'
          }}
        >
          <Button
            variant="outlined"
            size="small"
            color="primary"
            onClick={props.editTask}
          >
            Edit
          </Button>

          <Button
            variant="outlined"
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