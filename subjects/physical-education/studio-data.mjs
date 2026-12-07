// Hand-written questions that distinguish knowledge from applying it to a scenario.
export const diagnostic = [
  [0, 'Concept', 'Which muscle actively straightens the elbow during the push in a chest pass?', ['Biceps', 'Triceps', 'Hamstrings'], 1, 'The triceps extends the elbow. The biceps is a flexor.'],
  [2, 'Data', 'A rower has a stroke volume of 100 mL and a heart rate of 140 bpm. What is their cardiac output?', ['14 L/min', '1.4 L/min', '140 L/min'], 0, 'Multiply to get 14,000 mL/min, then divide by 1,000 to convert to litres.'],
  [4, 'Test quality', 'Which change most weakens a comparison between two agility-test results?', ['Using the same warm-up', 'Wearing the same shoes', 'Changing the course surface'], 2, 'A different surface can change grip and speed independently of training.'],
  [5, 'Application', 'Which session is most specific to repeated badminton rallies?', ['A steady 30-minute run', 'Repeated court lunges and shuffles with short recovery', 'One maximal vertical jump'], 1, 'Repeated court movements and recovery better match the pattern of play.'],
  [7, 'Concept', 'Which comment gives knowledge of performance?', ['The serve landed in', 'You won eight points on serve', 'You contacted the ball behind your shoulder'], 2, 'It describes the movement. The other comments report outcomes.'],
  [8, 'Application', 'An archer is rushing because they feel over-aroused. Which action best addresses their immediate problem?', ['Use a familiar breathing and pre-shot routine', 'Add louder music before each shot', 'Shoot more quickly to clear the queue'], 0, 'A routine can regulate arousal and redirect attention to the execution of the shot.'],
  [9, 'Application', 'Several students cannot attend a club because they lack transport. Which change directly addresses this barrier?', ['Buy new team shirts', 'Schedule a session before the late bus', 'Post the results on social media'], 1, 'The revised time gives students a practical way to get home.'],
  [10, 'Explanation', 'Why might a single video angle be weak evidence for a referee decision?', ['Playback always changes the rules', 'A video cannot show movement', 'The angle can obscure contact or distance'], 2, 'A second view may reveal an event hidden by perspective or another player.']
];

export const drills = [
  { name: 'Heart-rate recovery', columns: ['Measurement', 'Runner A', 'Runner B'],
    rows: [['End of exercise', '160 bpm', '160 bpm'], ['After one minute', '121 bpm', '135 bpm']],
    prompt: 'How many beats per minute did Runner A’s heart rate drop in the first minute?',
    answer: 39, unit: 'bpm',
    explanation: '160 − 121 = 39 bpm. Runner B dropped 25 bpm. A’s heart rate fell faster in this test, but compare the same training and test conditions before drawing conclusions about fitness.' },
  { name: 'Compare two agility tests', columns: ['Test', 'Time', 'Surface'],
    rows: [['Baseline', '20.2 s', 'Indoor court'], ['Retest', '18.8 s', 'Outdoor track']],
    prompt: 'How many seconds faster was the retest?',
    answer: 1.4, unit: 'seconds',
    explanation: '20.2 − 18.8 = 1.4 seconds. The changed surface could also affect the result. Keep the surface, course, warm-up and timing method consistent.' },
  { name: 'Training log', columns: ['Session', 'Work intervals', 'Seconds per interval'],
    rows: [['Week 1', '6', '30'], ['Week 2', '8', '30']],
    prompt: 'How many more seconds of work did the athlete complete in Week 2?',
    answer: 60, unit: 'seconds',
    explanation: 'Week 1 was 180 seconds and Week 2 was 240 seconds. The increase is 60 seconds. Use effort, recovery and technique as well as work time to decide whether progression is appropriate.' }
];
