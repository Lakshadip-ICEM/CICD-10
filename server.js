const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));

// In-memory database (replace with MongoDB/PostgreSQL in production)
let users = [];
let workoutLogs = [];

// API Routes

// Get user profile
app.get('/api/user/:id', (req, res) => {
    const user = users.find(u => u.id === req.params.id);
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

// Save user profile
app.post('/api/user', (req, res) => {
    const { id, age, gender, height, weight, goal, bmi } = req.body;
    
    const existingUser = users.find(u => u.id === id);
    
    if (existingUser) {
        // Update existing user
        Object.assign(existingUser, { age, gender, height, weight, goal, bmi, updatedAt: new Date() });
        res.json({ message: 'User updated successfully', user: existingUser });
    } else {
        // Create new user
        const newUser = {
            id: id || Date.now().toString(),
            age,
            gender,
            height,
            weight,
            goal,
            bmi,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        users.push(newUser);
        res.json({ message: 'User created successfully', user: newUser });
    }
});

// Log workout
app.post('/api/workout-log', (req, res) => {
    const { userId, date, exercises, duration, caloriesBurned } = req.body;
    
    const workoutLog = {
        id: Date.now().toString(),
        userId,
        date,
        exercises,
        duration,
        caloriesBurned,
        createdAt: new Date()
    };
    
    workoutLogs.push(workoutLog);
    res.json({ message: 'Workout logged successfully', log: workoutLog });
});

// Get workout history
app.get('/api/workout-log/:userId', (req, res) => {
    const userLogs = workoutLogs.filter(log => log.userId === req.params.userId);
    res.json(userLogs);
});

// Calculate BMI endpoint
app.post('/api/calculate-bmi', (req, res) => {
    const { height, weight } = req.body;
    
    if (!height || !weight) {
        return res.status(400).json({ error: 'Height and weight are required' });
    }
    
    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    
    let category;
    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi < 25) {
        category = 'Normal Weight';
    } else if (bmi < 30) {
        category = 'Overweight';
    } else {
        category = 'Obese';
    }
    
    res.json({ bmi: parseFloat(bmi), category });
});

// Get personalized workout plan
app.post('/api/workout-plan', (req, res) => {
    const { goal, bmi, age, gender } = req.body;
    
    // This would typically query a database or use an algorithm
    // For now, returning a sample plan
    const plans = {
        lose: {
            name: "Weight Loss Program",
            description: "High-intensity workouts focused on burning calories",
            weeksPerCycle: 4
        },
        maintain: {
            name: "Maintenance Program",
            description: "Balanced workouts to maintain current fitness level",
            weeksPerCycle: 4
        },
        gain: {
            name: "Muscle Building Program",
            description: "Strength training focused on muscle growth",
            weeksPerCycle: 4
        }
    };
    
    res.json(plans[goal] || plans.maintain);
});

// Get personalized diet plan
app.post('/api/diet-plan', (req, res) => {
    const { goal, weight, height, age, gender } = req.body;
    
    // Calculate BMR (Basal Metabolic Rate)
    let bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    // Calculate TDEE (Total Daily Energy Expenditure) with activity factor
    const tdee = bmr * 1.55; // Moderate activity
    
    let targetCalories;
    if (goal === 'lose') {
        targetCalories = Math.round(tdee - 500); // 500 calorie deficit
    } else if (goal === 'gain') {
        targetCalories = Math.round(tdee + 300); // 300 calorie surplus
    } else {
        targetCalories = Math.round(tdee);
    }
    
    // Calculate macros
    const protein = Math.round((targetCalories * 0.30) / 4); // 30% protein (4 cal/g)
    const carbs = Math.round((targetCalories * 0.40) / 4);   // 40% carbs (4 cal/g)
    const fats = Math.round((targetCalories * 0.30) / 9);    // 30% fats (9 cal/g)
    
    res.json({
        targetCalories,
        macros: {
            protein: `${protein}g`,
            carbs: `${carbs}g`,
            fats: `${fats}g`
        },
        meals: 6,
        waterIntake: '3-4 liters/day'
    });
});

// Get all exercises
app.get('/api/exercises', (req, res) => {
    const exercises = [
        { id: 1, name: 'Push-ups', category: 'chest', difficulty: 'beginner' },
        { id: 2, name: 'Squats', category: 'legs', difficulty: 'beginner' },
        { id: 3, name: 'Plank', category: 'core', difficulty: 'beginner' },
        // Add more exercises as needed
    ];
    
    res.json(exercises);
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date() });
});

// Serve index.html for root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 FitPulse server is running on http://localhost:${PORT}`);
    console.log(`📊 API is available at http://localhost:${PORT}/api`);
});

module.exports = app;
