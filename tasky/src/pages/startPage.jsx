import { useContext } from "react";
import { AuthContext } from '../contexts/authContext';
import { Link } from "react-router";
import { Container, Typography } from "@mui/material";
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';

const StartPage = () => {
    const context = useContext(AuthContext);

    return (
        <Container maxWidth="sm" sx={{
            textAlign: 'center',
            mt: 5,
            p: 4,
            backgroundColor: 'white',
            borderRadius: '12px',
            border: '1px solid #e2e8f0'
        }}>
            <FitnessCenterIcon sx={{ fontSize: 80, color: '#1976d2', mb: 2 }} />

            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
                Workout Tracker
            </Typography>

            {context.isAuthenticated ? (
                <Typography variant="h6">
                    Welcome {context.userName}! View your <Link to="/workouts">Workouts</Link> or your <Link to="/profile">Profile</Link>.
                </Typography>
            ) : (
                <Typography variant="h6">
                    <Link to="/login">Login</Link> or <Link to="/signup">Signup</Link> to track your workouts!
                </Typography>
            )}
        </Container>
    );
};

export default StartPage;