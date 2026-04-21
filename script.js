// Exercise Database with Animation Data
const exerciseDatabase = [
    {
        id: 1,
        name: "Push-ups",
        category: "chest",
        difficulty: "beginner",
        sets: "3",
        reps: "12-15",
        instructions: [
            "Start in a plank position with hands shoulder-width apart",
            "Keep your body in a straight line from head to heels",
            "Lower your body until chest nearly touches the floor",
            "Push back up to starting position",
            "Keep core engaged throughout the movement"
        ],
        muscles: "Chest, Triceps, Shoulders"
    },
    {
        id: 2,
        name: "Squats",
        category: "legs",
        difficulty: "beginner",
        sets: "3",
        reps: "15-20",
        instructions: [
            "Stand with feet shoulder-width apart",
            "Keep chest up and core tight",
            "Lower down as if sitting in a chair",
            "Go down until thighs are parallel to ground",
            "Push through heels to return to start"
        ],
        muscles: "Quadriceps, Glutes, Hamstrings"
    },
    {
        id: 3,
        name: "Plank",
        category: "core",
        difficulty: "beginner",
        sets: "3",
        reps: "30-60 sec",
        instructions: [
            "Start in a forearm plank position",
            "Keep body in straight line from head to heels",
            "Engage core and squeeze glutes",
            "Don't let hips sag or pike up",
            "Hold the position while breathing normally"
        ],
        muscles: "Core, Shoulders, Back"
    },
    {
        id: 4,
        name: "Lunges",
        category: "legs",
        difficulty: "beginner",
        sets: "3",
        reps: "12 each leg",
        instructions: [
            "Stand tall with feet hip-width apart",
            "Step forward with one leg",
            "Lower hips until both knees bent at 90 degrees",
            "Push back to starting position",
            "Alternate legs"
        ],
        muscles: "Quadriceps, Glutes, Hamstrings"
    },
    {
        id: 5,
        name: "Burpees",
        category: "cardio",
        difficulty: "intermediate",
        sets: "3",
        reps: "10-15",
        instructions: [
            "Start standing, then squat down",
            "Place hands on floor and jump feet back to plank",
            "Do a push-up (optional)",
            "Jump feet back to hands",
            "Explosively jump up with arms overhead"
        ],
        muscles: "Full Body, Cardio"
    },
    {
        id: 6,
        name: "Mountain Climbers",
        category: "cardio",
        difficulty: "intermediate",
        sets: "3",
        reps: "20-30",
        instructions: [
            "Start in high plank position",
            "Bring one knee toward chest",
            "Quickly switch legs",
            "Keep hips level and core tight",
            "Maintain a steady rhythm"
        ],
        muscles: "Core, Cardio, Shoulders"
    },
    {
        id: 7,
        name: "Dumbbell Rows",
        category: "back",
        difficulty: "intermediate",
        sets: "3",
        reps: "12-15",
        instructions: [
            "Hinge at hips with slight knee bend",
            "Hold dumbbell in one hand",
            "Pull dumbbell to hip, keeping elbow close",
            "Squeeze shoulder blade at top",
            "Lower with control"
        ],
        muscles: "Back, Biceps, Core"
    },
    {
        id: 8,
        name: "Bicep Curls",
        category: "arms",
        difficulty: "beginner",
        sets: "3",
        reps: "12-15",
        instructions: [
            "Stand with dumbbells at sides, palms forward",
            "Keep elbows close to torso",
            "Curl weights up to shoulders",
            "Squeeze biceps at top",
            "Lower with control"
        ],
        muscles: "Biceps"
    },
    {
        id: 9,
        name: "Tricep Dips",
        category: "arms",
        difficulty: "beginner",
        sets: "3",
        reps: "10-12",
        instructions: [
            "Sit on edge of chair, hands beside hips",
            "Slide forward off chair",
            "Lower body by bending elbows",
            "Keep elbows pointing back",
            "Press back up to start"
        ],
        muscles: "Triceps, Shoulders"
    },
    {
        id: 10,
        name: "Deadlifts",
        category: "back",
        difficulty: "intermediate",
        sets: "3",
        reps: "10-12",
        instructions: [
            "Stand with feet hip-width, barbell over mid-foot",
            "Hinge at hips, grip bar outside knees",
            "Keep back straight, chest up",
            "Drive through heels to stand",
            "Lower with control"
        ],
        muscles: "Back, Glutes, Hamstrings"
    },
    {
        id: 11,
        name: "Shoulder Press",
        category: "shoulders",
        difficulty: "intermediate",
        sets: "3",
        reps: "10-12",
        instructions: [
            "Hold dumbbells at shoulder height",
            "Press weights overhead",
            "Keep core tight",
            "Fully extend arms at top",
            "Lower with control"
        ],
        muscles: "Shoulders, Triceps"
    },
    {
        id: 12,
        name: "Jump Rope",
        category: "cardio",
        difficulty: "beginner",
        sets: "3",
        reps: "60 sec",
        instructions: [
            "Hold rope handles at hip level",
            "Swing rope with wrists, not arms",
            "Jump on balls of feet",
            "Keep jumps small and quick",
            "Maintain steady rhythm"
        ],
        muscles: "Cardio, Calves"
    }
];

// Workout Plans Based on Goals
const workoutPlans = {
    lose: {
        name: "Weight Loss Program",
        days: [
            {
                day: "Monday",
                focus: "Full Body + Cardio",
                exercises: ["Burpees", "Mountain Climbers", "Squats", "Push-ups", "Jump Rope"]
            },
            {
                day: "Tuesday",
                focus: "Active Recovery",
                exercises: ["Plank", "Lunges", "Bicep Curls", "Tricep Dips"]
            },
            {
                day: "Wednesday",
                focus: "HIIT Cardio",
                exercises: ["Burpees", "Mountain Climbers", "Jump Rope", "Squats", "Lunges"]
            },
            {
                day: "Thursday",
                focus: "Upper Body",
                exercises: ["Push-ups", "Dumbbell Rows", "Shoulder Press", "Tricep Dips", "Plank"]
            },
            {
                day: "Friday",
                focus: "Lower Body + Cardio",
                exercises: ["Squats", "Lunges", "Deadlifts", "Jump Rope", "Mountain Climbers"]
            },
            {
                day: "Saturday",
                focus: "Full Body Circuit",
                exercises: ["Burpees", "Push-ups", "Squats", "Plank", "Bicep Curls"]
            },
            {
                day: "Sunday",
                focus: "Rest or Light Activity",
                exercises: ["Stretching", "Walking", "Yoga"]
            }
        ]
    },
    maintain: {
        name: "Maintenance Program",
        days: [
            {
                day: "Monday",
                focus: "Upper Body",
                exercises: ["Push-ups", "Dumbbell Rows", "Shoulder Press", "Bicep Curls", "Tricep Dips"]
            },
            {
                day: "Tuesday",
                focus: "Lower Body",
                exercises: ["Squats", "Lunges", "Deadlifts", "Plank"]
            },
            {
                day: "Wednesday",
                focus: "Cardio",
                exercises: ["Jump Rope", "Mountain Climbers", "Burpees"]
            },
            {
                day: "Thursday",
                focus: "Core & Arms",
                exercises: ["Plank", "Bicep Curls", "Tricep Dips", "Push-ups", "Mountain Climbers"]
            },
            {
                day: "Friday",
                focus: "Full Body",
                exercises: ["Squats", "Push-ups", "Dumbbell Rows", "Lunges", "Shoulder Press"]
            },
            {
                day: "Saturday",
                focus: "Active Recovery",
                exercises: ["Light cardio", "Stretching", "Plank"]
            },
            {
                day: "Sunday",
                focus: "Rest",
                exercises: ["Rest Day"]
            }
        ]
    },
    gain: {
        name: "Muscle Building Program",
        days: [
            {
                day: "Monday",
                focus: "Chest & Triceps",
                exercises: ["Push-ups", "Shoulder Press", "Tricep Dips", "Plank"]
            },
            {
                day: "Tuesday",
                focus: "Back & Biceps",
                exercises: ["Dumbbell Rows", "Deadlifts", "Bicep Curls", "Plank"]
            },
            {
                day: "Wednesday",
                focus: "Legs",
                exercises: ["Squats", "Lunges", "Deadlifts", "Plank"]
            },
            {
                day: "Thursday",
                focus: "Shoulders & Arms",
                exercises: ["Shoulder Press", "Bicep Curls", "Tricep Dips", "Push-ups"]
            },
            {
                day: "Friday",
                focus: "Full Body Strength",
                exercises: ["Deadlifts", "Squats", "Push-ups", "Dumbbell Rows", "Plank"]
            },
            {
                day: "Saturday",
                focus: "Active Recovery",
                exercises: ["Light cardio", "Stretching", "Core work"]
            },
            {
                day: "Sunday",
                focus: "Rest",
                exercises: ["Rest Day"]
            }
        ]
    }
};

// Diet Plans Based on Goals
const dietPlans = {
    lose: {
        calories: 1800,
        meals: [
            {
                name: "Breakfast",
                icon: "🌅",
                foods: ["Oatmeal with berries", "2 boiled eggs", "Green tea"],
                calories: 350
            },
            {
                name: "Mid-Morning Snack",
                icon: "🥗",
                foods: ["Apple", "10 almonds"],
                calories: 150
            },
            {
                name: "Lunch",
                icon: "🍽️",
                foods: ["Grilled chicken breast (150g)", "Brown rice (1 cup)", "Mixed vegetables", "Salad"],
                calories: 500
            },
            {
                name: "Evening Snack",
                icon: "🥤",
                foods: ["Protein shake", "Banana"],
                calories: 200
            },
            {
                name: "Dinner",
                icon: "🌙",
                foods: ["Grilled fish (150g)", "Quinoa (1 cup)", "Steamed broccoli", "Side salad"],
                calories: 450
            },
            {
                name: "Before Bed",
                icon: "😴",
                foods: ["Greek yogurt", "Handful of berries"],
                calories: 150
            }
        ]
    },
    maintain: {
        calories: 2200,
        meals: [
            {
                name: "Breakfast",
                icon: "🌅",
                foods: ["Whole grain toast (2 slices)", "Scrambled eggs (3)", "Avocado", "Orange juice"],
                calories: 450
            },
            {
                name: "Mid-Morning Snack",
                icon: "🥗",
                foods: ["Greek yogurt", "Mixed nuts", "Honey"],
                calories: 250
            },
            {
                name: "Lunch",
                icon: "🍽️",
                foods: ["Grilled chicken wrap", "Sweet potato", "Mixed greens", "Olive oil dressing"],
                calories: 600
            },
            {
                name: "Evening Snack",
                icon: "🥤",
                foods: ["Protein bar", "Apple"],
                calories: 200
            },
            {
                name: "Dinner",
                icon: "🌙",
                foods: ["Lean beef (150g)", "Brown rice (1.5 cups)", "Roasted vegetables", "Salad"],
                calories: 550
            },
            {
                name: "Before Bed",
                icon: "😴",
                foods: ["Cottage cheese", "Berries"],
                calories: 150
            }
        ]
    },
    gain: {
        calories: 2800,
        meals: [
            {
                name: "Breakfast",
                icon: "🌅",
                foods: ["4 whole eggs", "2 cups oatmeal", "Banana", "Peanut butter", "Whole milk"],
                calories: 650
            },
            {
                name: "Mid-Morning Snack",
                icon: "🥗",
                foods: ["Protein shake (whey)", "Granola", "Almonds (20)"],
                calories: 400
            },
            {
                name: "Lunch",
                icon: "🍽️",
                foods: ["Chicken breast (200g)", "White rice (2 cups)", "Vegetables", "Avocado", "Olive oil"],
                calories: 750
            },
            {
                name: "Pre-Workout",
                icon: "💪",
                foods: ["Banana", "Rice cakes with honey", "Coffee"],
                calories: 250
            },
            {
                name: "Post-Workout",
                icon: "🥤",
                foods: ["Protein shake (2 scoops)", "Sweet potato", "Berries"],
                calories: 400
            },
            {
                name: "Dinner",
                icon: "🌙",
                foods: ["Salmon (200g)", "Quinoa (2 cups)", "Broccoli", "Salad with nuts"],
                calories: 700
            },
            {
                name: "Before Bed",
                icon: "😴",
                foods: ["Casein protein shake", "Greek yogurt", "Walnuts"],
                calories: 350
            }
        ]
    }
};

// BMI Calculation
function calculateBMI() {
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const height = parseInt(document.getElementById('height').value);
    const weight = parseInt(document.getElementById('weight').value);
    const goal = document.getElementById('goal').value;

    if (!age || !height || !weight) {
        alert('Please fill in all fields');
        return;
    }

    // Calculate BMI
    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    // Determine category
    let category, color;
    if (bmi < 18.5) {
        category = 'Underweight';
        color = '#3B82F6';
    } else if (bmi < 25) {
        category = 'Normal Weight';
        color = '#10B981';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = '#F59E0B';
    } else {
        category = 'Obese';
        color = '#EF4444';
    }

    // Update UI
    document.getElementById('bmiValue').textContent = bmi;
    document.getElementById('bmiCategory').textContent = category;
    document.getElementById('bmiValue').style.color = color;

    // Update indicator position
    const indicator = document.getElementById('bmiIndicator');
    let position;
    if (bmi < 18.5) {
        position = (bmi / 18.5) * 25;
    } else if (bmi < 25) {
        position = 25 + ((bmi - 18.5) / 6.5) * 25;
    } else if (bmi < 30) {
        position = 50 + ((bmi - 25) / 5) * 25;
    } else {
        position = 75 + Math.min(((bmi - 30) / 10) * 25, 25);
    }
    indicator.style.left = Math.min(position, 100) + '%';

    // Generate plans
    generateWorkoutPlan(goal);
    generateDietPlan(goal);
    populateExercises();

    // Smooth scroll to workout section
    setTimeout(() => {
        document.getElementById('workout').scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

// Generate Workout Plan
function generateWorkoutPlan(goal) {
    const plan = workoutPlans[goal];
    const workoutContainer = document.getElementById('workoutPlan');
    
    let html = '';
    plan.days.forEach((day, index) => {
        html += `
            <div class="day-card" style="animation: fadeInUp 0.5s ease ${index * 0.1}s both">
                <div class="day-header">
                    <div class="day-number">Day ${index + 1}</div>
                </div>
                <div class="day-name">${day.day}</div>
                <div style="color: var(--text-light); margin: 0.5rem 0; font-weight: 600;">${day.focus}</div>
                <ul class="exercise-list">
                    ${day.exercises.map(ex => {
                        const exercise = exerciseDatabase.find(e => e.name === ex);
                        return `
                            <li>
                                <span class="exercise-name">${ex}</span>
                                <span class="exercise-reps">${exercise ? exercise.sets + ' sets' : ''}</span>
                            </li>
                        `;
                    }).join('')}
                </ul>
            </div>
        `;
    });
    
    workoutContainer.innerHTML = html;
}

// Generate Diet Plan
function generateDietPlan(goal) {
    const plan = dietPlans[goal];
    const dietContainer = document.getElementById('dietPlan');
    
    let html = '';
    plan.meals.forEach((meal, index) => {
        html += `
            <div class="meal-card" style="animation: fadeInUp 0.5s ease ${index * 0.1}s both">
                <div class="meal-header">
                    <span class="meal-icon">${meal.icon}</span>
                    <span class="meal-name">${meal.name}</span>
                </div>
                <ul class="food-list">
                    ${meal.foods.map(food => `<li>${food}</li>`).join('')}
                </ul>
                <div class="calories">~${meal.calories} calories</div>
            </div>
        `;
    });
    
    html += `
        <div class="meal-card" style="animation: fadeInUp 0.5s ease ${plan.meals.length * 0.1}s both; background: linear-gradient(135deg, var(--primary), var(--danger)); color: white;">
            <div class="meal-header">
                <span class="meal-icon">📊</span>
                <span class="meal-name">Daily Total</span>
            </div>
            <div style="font-size: 2.5rem; font-weight: 700; text-align: center; margin: 2rem 0;">
                ${plan.calories} calories
            </div>
            <div style="text-align: center; opacity: 0.9;">
                Balanced macros for your ${goal === 'lose' ? 'weight loss' : goal === 'gain' ? 'muscle gain' : 'maintenance'} goal
            </div>
        </div>
    `;
    
    dietContainer.innerHTML = html;
}

// Populate Exercise Cards
function populateExercises() {
    const exerciseGrid = document.getElementById('exerciseGrid');
    
    let html = '';
    exerciseDatabase.forEach((exercise, index) => {
        const icons = {
            chest: '💪',
            legs: '🦵',
            core: '🎯',
            cardio: '❤️',
            back: '🏋️',
            arms: '💪',
            shoulders: '🤸'
        };
        
        html += `
            <div class="exercise-card" onclick="showExerciseModal(${exercise.id})" style="animation: fadeInUp 0.5s ease ${index * 0.05}s both">
                <div class="exercise-thumbnail">
                    <div class="exercise-icon">${icons[exercise.category] || '💪'}</div>
                </div>
                <div class="exercise-info">
                    <div class="exercise-title">${exercise.name}</div>
                    <div class="exercise-meta">${exercise.sets} sets × ${exercise.reps} | ${exercise.difficulty}</div>
                </div>
            </div>
        `;
    });
    
    exerciseGrid.innerHTML = html;
}

// Show Exercise Modal with Animation
function showExerciseModal(exerciseId) {
    const exercise = exerciseDatabase.find(e => e.id === exerciseId);
    const modal = document.getElementById('exerciseModal');
    
    document.getElementById('modalTitle').textContent = exercise.name;
    
    // Create animated SVG
    const animationHTML = createExerciseAnimation(exercise);
    document.getElementById('exerciseAnimation').innerHTML = animationHTML;
    
    // Create instructions
    const instructionsHTML = `
        <h4>Target Muscles: ${exercise.muscles}</h4>
        <h4>How to Perform:</h4>
        <ol>
            ${exercise.instructions.map(step => `<li>${step}</li>`).join('')}
        </ol>
        <div style="margin-top: 1.5rem; padding: 1rem; background: white; border-left: 4px solid var(--primary); border-radius: 8px;">
            <strong>Sets & Reps:</strong> ${exercise.sets} sets of ${exercise.reps}
        </div>
    `;
    document.getElementById('exerciseInstructions').innerHTML = instructionsHTML;
    
    modal.style.display = 'block';
}

// Create Exercise Animation
function createExerciseAnimation(exercise) {
    const animations = {
        "Push-ups": `
            <svg width="100%" height="100%" viewBox="0 0 400 300">
                <style>
                    .pushup-body { animation: pushup 2s ease-in-out infinite; }
                    @keyframes pushup {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-30px); }
                    }
                </style>
                <rect x="50" y="200" width="300" height="10" fill="#004E89"/>
                <g class="pushup-body">
                    <ellipse cx="200" cy="180" rx="60" ry="30" fill="#FF6B35"/>
                    <rect x="140" y="180" width="120" height="15" fill="#FF6B35"/>
                    <circle cx="170" cy="160" r="20" fill="#FFD23F"/>
                    <rect x="100" y="185" width="40" height="10" fill="#FF6B35"/>
                    <rect x="260" y="185" width="40" height="10" fill="#FF6B35"/>
                </g>
                <text x="200" y="250" text-anchor="middle" fill="#004E89" font-size="20" font-weight="bold">Push-up Motion</text>
            </svg>
        `,
        "Squats": `
            <svg width="100%" height="100%" viewBox="0 0 400 300">
                <style>
                    .squat-body { animation: squat 2s ease-in-out infinite; }
                    @keyframes squat {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(40px); }
                    }
                </style>
                <rect x="50" y="250" width="300" height="10" fill="#004E89"/>
                <g class="squat-body">
                    <circle cx="200" cy="80" r="25" fill="#FFD23F"/>
                    <rect x="185" y="105" width="30" height="60" fill="#FF6B35"/>
                    <rect x="185" y="165" width="15" height="50" fill="#004E89"/>
                    <rect x="200" y="165" width="15" height="50" fill="#004E89"/>
                    <line x1="170" y1="120" x2="150" y2="150" stroke="#FF6B35" stroke-width="8"/>
                    <line x1="230" y1="120" x2="250" y2="150" stroke="#FF6B35" stroke-width="8"/>
                </g>
                <text x="200" y="280" text-anchor="middle" fill="#004E89" font-size="20" font-weight="bold">Squat Motion</text>
            </svg>
        `,
        "Plank": `
            <svg width="100%" height="100%" viewBox="0 0 400 300">
                <style>
                    .plank-body { animation: plank 3s ease-in-out infinite; }
                    @keyframes plank {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-5px); }
                    }
                </style>
                <rect x="50" y="200" width="300" height="10" fill="#004E89"/>
                <g class="plank-body">
                    <rect x="120" y="150" width="160" height="25" fill="#FF6B35"/>
                    <circle cx="120" cy="162" r="15" fill="#FFD23F"/>
                    <rect x="100" y="160" width="20" height="8" fill="#FF6B35"/>
                    <rect x="280" y="160" width="20" height="8" fill="#FF6B35"/>
                    <rect x="115" y="175" width="10" height="25" fill="#004E89"/>
                    <rect x="275" y="175" width="10" height="25" fill="#004E89"/>
                </g>
                <text x="200" y="240" text-anchor="middle" fill="#004E89" font-size="20" font-weight="bold">Hold Plank Position</text>
            </svg>
        `
    };
    
    return animations[exercise.name] || `
        <svg width="100%" height="100%" viewBox="0 0 400 300">
            <circle cx="200" cy="150" r="60" fill="#FF6B35" opacity="0.8">
                <animate attributeName="r" values="60;70;60" dur="2s" repeatCount="indefinite"/>
            </circle>
            <text x="200" y="160" text-anchor="middle" fill="white" font-size="24" font-weight="bold">${exercise.name}</text>
        </svg>
    `;
}

// Close Modal
function closeModal() {
    document.getElementById('exerciseModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('exerciseModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Initialize page
window.addEventListener('load', () => {
    populateExercises();
});
