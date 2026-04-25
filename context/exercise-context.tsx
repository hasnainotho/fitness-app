import React, { createContext, ReactNode, useContext, useMemo, useState } from 'react'


const exercise_data = [
    {
        "exerciseId": "01qpYSe",
        "name": "upward facing dog",
        "description": "The upward facing dog is a yoga pose that stretches the chest and strengthens the arms and spine. It is often used as a transition between poses in a yoga flow.",
        "gifUrl": "https://static.exercisedb.dev/media/01qpYSe.gif",
        "bodyParts": [
        "back"
        ],
        "equipments": [
        "body weight"
        ],
        "targetMuscles": [
        "spine"
        ],
        "secondaryMuscles": [
        "shoulders",
        "chest"
        ],
        "instructions": [
        "Step:1 Lie face down on the floor with your legs extended behind you.",
        "Step:2 Place your hands on the floor next to your lower ribs, fingers pointing forward.",
        "Step:3 Press your hands firmly into the floor and straighten your arms, lifting your torso and thighs off the ground.",
        "Step:4 Roll your shoulders back and down, opening your chest and lifting your gaze towards the ceiling.",
        "Step:5 Hold this position for a few breaths, then slowly lower your body back down to the starting position.",
        "Step:6 Repeat for the desired number of repetitions."
        ]
    },
    {
        "exerciseId": "03lzqwk",
        "name": "assisted hanging knee raise",
        "description": "The assisted hanging knee raise is an exercise that targets the abdominal muscles, particularly the lower abs. It is performed by hanging from a pull-up bar and lifting the knees towards the chest while engaging the core muscles.",
        "gifUrl": "https://static.exercisedb.dev/media/03lzqwk.gif",
        "bodyParts": [
        "waist"
        ],
        "equipments": [
        "assisted"
        ],
        "targetMuscles": [
        "abs"
        ],
        "secondaryMuscles": [
        "hip flexors"
        ],
        "instructions": [
        "Step:1 Hang from a pull-up bar with your arms fully extended and your palms facing away from you.",
        "Step:2 Engage your core muscles and lift your knees towards your chest, bending at the hips and knees.",
        "Step:3 Pause for a moment at the top of the movement, squeezing your abs.",
        "Step:4 Slowly lower your legs back down to the starting position.",
        "Step:5 Repeat for the desired number of repetitions."
        ]
    },
    {
        "exerciseId": "05Cf2v8",
        "name": "impossible dips",
        "description": "Impossible dips are a challenging bodyweight exercise that primarily targets the triceps, chest, and shoulders. They are performed using parallel bars or dip bars, where you lower your body by bending your elbows and then push back up to the starting position. The exercise is called 'impossible' because it requires significant upper body strength and control to perform correctly.",
        "gifUrl": "https://static.exercisedb.dev/media/05Cf2v8.gif",
        "bodyParts": [
        "upper arms"
        ],
        "equipments": [
        "body weight"
        ],
        "targetMuscles": [
        "triceps"
        ],
        "secondaryMuscles": [
        "chest",
        "shoulders"
        ],
        "instructions": [
        "Step:1 Position yourself between two parallel bars with your arms fully extended and your body suspended in the air.",
        "Step:2 Bend your knees and cross your ankles.",
        "Step:3 Lower your body by bending your elbows until your upper arms are parallel to the ground.",
        "Step:4 Pause for a moment, then push yourself back up to the starting position by straightening your arms.",
        "Step:5 Repeat for the desired number of repetitions."
        ]
    },
    {
        "exerciseId": "0br45wL",
        "name": "push-up inside leg kick",
        "description": "A variation of the push-up that incorporates a leg movement to increase core engagement and challenge the stabilizing muscles.",
        "gifUrl": "https://static.exercisedb.dev/media/0br45wL.gif",
        "bodyParts": [
        "upper legs"
        ],
        "equipments": [
        "body weight"
        ],
        "targetMuscles": [
        "glutes"
        ],
        "secondaryMuscles": [
        "quadriceps",
        "hamstrings",
        "calves",
        "core"
        ],
        "instructions": [
        "Step:1 Start in a push-up position with your hands slightly wider than shoulder-width apart and your feet together.",
        "Step:2 Lower your body towards the ground by bending your elbows, keeping your back straight and your core engaged.",
        "Step:3 As you push back up, lift one leg off the ground and kick it out to the side, keeping it straight.",
        "Step:4 Lower your leg back down and repeat the push-up, then switch to the other leg.",
        "Step:5 Continue alternating leg kicks with each push-up repetition."
        ]
    },
    {
        "exerciseId": "0CXGHya",
        "name": "cable cross-over variation",
        "description": "The cable cross-over variation is a strength training exercise that targets the chest muscles. It is performed using a cable machine, where you stand between two high pulleys and pull the cables together in front of your body, crossing your arms over each other. This exercise helps to build strength and definition in the chest while also engaging the shoulders and triceps.",
        "gifUrl": "https://static.exercisedb.dev/media/0CXGHya.gif",
        "bodyParts": [
        "chest"
        ],
        "equipments": [
        "cable"
        ],
        "targetMuscles": [
        "pectorals"
        ],
        "secondaryMuscles": [
        "deltoids",
        "triceps"
        ],
        "instructions": [
        "Step:1 Adjust the cable pulleys to chest height.",
        "Step:2 Stand in the center of the cable machine with one foot in front of the other.",
        "Step:3 Grasp the handles with your palms facing down and your arms extended out to the sides.",
        "Step:4 Take a step forward, keeping your arms slightly bent.",
        "Step:5 With a slight bend in your elbows, bring your hands together in front of your chest.",
        "Step:6 Pause for a moment, then slowly return your arms back to the starting position.",
        "Step:7 Repeat for the desired number of repetitions."
        ]
    },
    {
        "exerciseId": "0dCyly0",
        "name": "barbell seated bradford rocky press",
        "description": "The barbell seated Bradford Rocky Press is a shoulder exercise that targets the deltoid muscles. It is performed by sitting on a bench with a barbell, pressing the weight overhead while keeping the elbows slightly bent and pointing forward. This exercise helps to build strength and size in the shoulders while also engaging the triceps and upper back muscles.",
        "gifUrl": "https://static.exercisedb.dev/media/0dCyly0.gif",
        "bodyParts": [
        "shoulders"
        ],
        "equipments": [
        "barbell"
        ],
        "targetMuscles": [
        "delts"
        ],
        "secondaryMuscles": [
        "triceps",
        "upper back"
        ],
        "instructions": [
        "Step:1 Sit on a bench with your back straight and feet flat on the ground.",
        "Step:2 Hold the barbell with an overhand grip, slightly wider than shoulder-width apart.",
        "Step:3 Lift the barbell to shoulder height, keeping your elbows slightly bent and pointing forward.",
        "Step:4 Press the barbell overhead, fully extending your arms.",
        "Step:5 Lower the barbell back to shoulder height and repeat for the desired number of repetitions."
        ]
    },
    {
        "exerciseId": "0I5fUyn",
        "name": "band underhand pulldown with classic",
        "description": "The band underhand pulldown with classic is an exercise that targets the latissimus dorsi muscles in the back. It is performed using a resistance band, where you attach the band to a high anchor point and pull it down towards your chest while keeping your elbows close to your body. This exercise helps to build strength and definition in the back muscles while also engaging the biceps and forearms.",
        "gifUrl": "https://static.exercisedb.dev/media/0I5fUyn.gif",
        "bodyParts": [
        "back"
        ],
        "equipments": [
        "band"
        ],
        "targetMuscles": [
        "lats"
        ],
        "secondaryMuscles": [
        "biceps",
        "forearms"
        ],
        "instructions": [
        "Step:1 Attach the band to a high anchor point, such as a pull-up bar or sturdy beam.",
        "Step:2 Stand facing the anchor point with your feet shoulder-width apart.",
        "Step:3 Grasp the band with an underhand grip, hands slightly wider than shoulder-width apart. Emphasize classic control.",
        "Step:4 Extend your arms fully overhead, keeping your elbows slightly bent.",
        "Step:5 Engage your lats and pull the band down towards your chest, squeezing your shoulder blades together.",
        "Step:6 Pause for a moment at the bottom of the movement, then slowly release the tension and return to the starting position.",
        "Step:7 Repeat for the desired number of repetitions."
        ]
    },
    {
        "exerciseId": "0IgNjSM",
        "name": "dumbbell standing reverse curl",
        "description": "The dumbbell standing reverse curl is an exercise that targets the brachioradialis and brachialis muscles in the upper arms. It is performed by standing with a dumbbell in each hand, palms facing your body, and curling the weights upwards while keeping your upper arms stationary.",
        "gifUrl": "https://static.exercisedb.dev/media/0IgNjSM.gif",
        "bodyParts": [
        "upper arms"
        ],
        "equipments": [
        "dumbbell"
        ],
        "targetMuscles": [
        "biceps"
        ],
        "secondaryMuscles": [
        "forearms"
        ],
        "instructions": [
        "Step:1 Stand up straight with your feet shoulder-width apart and hold a dumbbell in each hand, palms facing your body.",
        "Step:2 Keeping your upper arms stationary, exhale and curl the weights while contracting your biceps. Continue to raise the weights until your biceps are fully contracted and the dumbbells are at shoulder level.",
        "Step:3 Hold the contracted position for a brief pause as you squeeze your biceps.",
        "Step:4 Inhale and slowly begin to lower the dumbbells back to the starting position.",
        "Step:5 Repeat for the desired number of repetitions."
        ]
    },
    {
        "exerciseId": "0jp9Rlz",
        "name": "one leg floor calf raise",
        "description": "The one leg floor calf raise is an exercise that targets the gastrocnemius and soleus muscles in the lower legs. It is performed by standing on one leg and raising the heel of the other foot off the ground, contracting the calf muscles.",
        "gifUrl": "https://static.exercisedb.dev/media/0jp9Rlz.gif",
        "bodyParts": [
        "lower legs"
        ],
        "equipments": [
        "body weight"
        ],
        "targetMuscles": [
        "calves"
        ],
        "secondaryMuscles": [
        "ankles",
        "feet"
        ],
        "instructions": [
        "Step:1 Stand with your feet hip-width apart and place your hands on a wall or sturdy object for balance.",
        "Step:2 Lift one foot off the ground and balance on the other foot.",
        "Step:3 Slowly raise your heel off the ground, lifting your body up onto the ball of your foot.",
        "Step:4 Pause for a moment at the top, then slowly lower your heel back down to the starting position.",
        "Step:5 Repeat for the desired number of repetitions, then switch legs and repeat."
        ]
    },
    {
        "exerciseId": "0JtKWum",
        "name": "dumbbell burpee",
        "description": "The dumbbell burpee is a high-intensity exercise that combines a squat, push-up, and jump to create a full-body workout. It is performed by starting in a standing position with a dumbbell in each hand, then lowering into a squat, placing the dumbbells on the ground, performing a push-up, jumping your feet back towards your hands, and finally standing up explosively.",
        "gifUrl": "https://static.exercisedb.dev/media/0JtKWum.gif",
        "bodyParts": [
        "cardio"
        ],
        "equipments": [
        "dumbbell"
        ],
        "targetMuscles": [
        "cardiovascular system"
        ],
        "secondaryMuscles": [
        "quadriceps",
        "hamstrings",
        "calves",
        "shoulders",
        "triceps",
        "core"
        ],
        "instructions": [
        "Step:1 Start in a standing position with your feet shoulder-width apart and a dumbbell in each hand.",
        "Step:2 Lower your body into a squat position, placing the dumbbells on the ground in front of you.",
        "Step:3 Kick your feet back into a push-up position, keeping your body in a straight line.",
        "Step:4 Perform a push-up, bending your elbows and lowering your chest towards the ground.",
        "Step:5 Jump your feet back towards your hands, landing in a squat position.",
        "Step:6 Stand up explosively, lifting the dumbbells off the ground and bringing them to your shoulders.",
        "Step:7 Press the dumbbells overhead, fully extending your arms.",
        "Step:8 Lower the dumbbells back to your shoulders and repeat the entire sequence for the desired number of repetitions."
        ]
    }
]

type Exercise = typeof exercise_data[number]

type ExerciseContextValue = {
    exercises: Exercise[]
    addExercise: (exercise: Exercise) => void
}

const ExerciseContext = createContext<ExerciseContextValue | undefined>(undefined)

type ExerciseProviderProps = {
    children: ReactNode
}

export function ExerciseProvider({ children }: ExerciseProviderProps) {
    const [exercises, setExercises] = useState<Exercise[]>(exercise_data)

    const addExercise = (exercise: Exercise) => {
        setExercises((prev) => [exercise, ...prev])
    }

    const value = useMemo(() => ({ exercises, addExercise}), [exercises])

    return <ExerciseContext.Provider value={value}>{children}</ExerciseContext.Provider>
}

export function useExerciseContext() {
    const context = useContext(ExerciseContext)
    if (!context) {
        throw new Error('useExerciseContext must be used within ExerciseProvider')
    }
    return context
}

