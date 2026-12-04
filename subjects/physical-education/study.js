(() => {
  const questions = [
    {
      prompt: 'Which muscle is the agonist during elbow extension in a basketball chest pass?',
      options: ['Biceps', 'Triceps', 'Hamstrings'],
      answer: 1,
      explanation: 'The triceps contracts to extend the elbow as the player pushes the ball away.'
    },
    {
      prompt: 'How do you calculate cardiac output?',
      options: ['Heart rate × stroke volume', 'Stroke volume ÷ heart rate', 'Breathing rate × stroke volume'],
      answer: 0,
      explanation: 'Multiplying beats per minute by the volume pumped per beat gives the volume pumped per minute.'
    },
    {
      prompt: 'Which test is most suitable for assessing cardiovascular endurance?',
      options: ['Standing broad jump', 'Sit-and-reach test', 'Multistage fitness test'],
      answer: 2,
      explanation: 'The multistage fitness test uses repeated shuttles at increasing speeds to assess aerobic endurance.'
    },
    {
      prompt: 'Which change best illustrates progressive overload?',
      options: ['Taking a week off training', 'Gradually adding repetitions over several weeks', 'Repeating the same workload every week'],
      answer: 1,
      explanation: 'Progressive overload gradually increases the demands placed on the body as it adapts.'
    },
    {
      prompt: 'Which statement gives knowledge of performance?',
      options: ['You scored six goals.', 'Your time was 14 seconds.', 'Your elbow dropped during the throw.'],
      answer: 2,
      explanation: 'Knowledge of performance describes how the movement was carried out. The score and time report outcomes.'
    },
    {
      prompt: 'Which example is an open skill?',
      options: ['Returning a badminton smash during a rally', 'Taking a basketball free throw', 'Performing a rehearsed floor routine'],
      answer: 0,
      explanation: 'The player must adapt the return to the position and speed of an incoming shuttle.'
    },
    {
      prompt: 'Which level of the sports development pyramid focuses on learning basic movement skills?',
      options: ['Elite', 'Performance', 'Foundation'],
      answer: 2,
      explanation: 'Foundation is the base of the pyramid, where people develop basic skills before progressing.'
    },
    {
      prompt: 'Which action directly addresses the cost barrier to sports participation?',
      options: ['Advertising the rules online', 'Offering subsidised sessions', 'Adding spectator seats'],
      answer: 1,
      explanation: 'A subsidy lowers what participants pay and can make sessions affordable to more people.'
    },
    {
      prompt: 'Where is the effort when the biceps produces elbow flexion in a curl?',
      options: ['Between the elbow and the load', 'Beyond the load', 'At the elbow joint itself'],
      answer: 0,
      explanation: 'The biceps applies effort between the elbow fulcrum and the load in the hand, making this a third-class lever.'
    },
    {
      prompt: 'A runner increases a continuous run from 20 to 25 minutes. Which FITT variable changes?',
      options: ['Type', 'Intensity', 'Time'],
      answer: 2,
      explanation: 'Time refers to the duration of the training session.'
    },
    {
      prompt: 'Which teaching method gives visual guidance to a new swimmer?',
      options: ['Verbally describe the movement', 'Demonstrate the arm action slowly', 'Tell the swimmer their lap time'],
      answer: 1,
      explanation: 'A demonstration lets the learner see a model of the movement to copy.'
    },
    {
      prompt: 'Which example best shows sportsmanship?',
      options: ['Admitting the ball touched you last', 'Delaying a restart to protect a lead', 'Appealing for every close decision'],
      answer: 0,
      explanation: 'Honesty about the last touch respects the official and the spirit of fair play.'
    }
  ];

  const quiz = document.querySelector('#pe-quiz');
  const questionList = document.querySelector('#quiz-questions');
  const result = document.querySelector('#quiz-result');
  const feedback = questions.map(({ prompt, options }, index) => {
    const group = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = (index + 1) + '. ' + prompt;
    group.append(legend);

    options.forEach((option, optionIndex) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'question-' + index;
      input.value = optionIndex;
      input.required = true;
      label.append(input, document.createTextNode(option));
      group.append(label);
    });

    const explanation = document.createElement('p');
    explanation.className = 'pe-feedback';
    explanation.hidden = true;
    group.append(explanation);
    questionList.append(group);
    return explanation;
  });

  quiz.addEventListener('submit', (event) => {
    event.preventDefault();
    const answers = new FormData(quiz);
    let score = 0;

    questions.forEach(({ options, answer, explanation }, index) => {
      const correct = answers.get('question-' + index) === String(answer);
      score += Number(correct);
      feedback[index].textContent = correct
        ? 'Correct. ' + explanation
        : 'Correct answer: ' + options[answer] + '. ' + explanation;
      feedback[index].dataset.correct = String(correct);
      feedback[index].hidden = false;
    });

    result.textContent = 'You scored ' + score + ' out of ' + questions.length + '.';
    result.focus();
  });

  function clearResults() {
    result.textContent = '';
    feedback.forEach((message) => { message.hidden = true; });
  }

  quiz.addEventListener('reset', clearResults);
  quiz.addEventListener('change', clearResults);
  quiz.hidden = false;

})();
