/* The Timelines page (#history-timelines): four periods to step through one event at a time, then a picture for every topic
   in date order. Built when the page is first opened. */
import { exhibit, exhibits } from './history-exhibits.js?v=2';

const timelines = [
  {
    name: 'Peace settlements',
    topic: 'versailles',
    events: [
      ['1918', 'The armistice', 'Germany agreed to stop fighting on 11 November. The Allies still had to agree on what the peace settlement would require.'],
      ['Jan 1919', 'Paris Peace Conference opens', 'France pressed for security, Britain balanced punishment with European stability, and the United States pressed for a League of Nations.'],
      ['Jun 1919', 'Treaty of Versailles signed', 'The treaty imposed territorial and military restrictions on Germany, established its liability for reparations and included the League Covenant.'],
      ['1921', 'Reparations fixed', 'The Reparations Commission fixed Germany’s liability at 132 billion gold marks. Arguments over how to pay continued.']
    ]
  },
  {
    name: 'German unification',
    topic: 'german-unification',
    events: [
      ['1848', 'Frankfurt Parliament assembles', 'Delegates tried to agree on a constitution for a united Germany. The Prussian king refused the imperial crown they offered in 1849.'],
      ['1864', 'War with Denmark', 'Prussia and Austria defeated Denmark. The settlement over Schleswig and Holstein created a new point of dispute between the victors.'],
      ['1866', 'Prussia defeats Austria', 'The victory at Königgrätz enabled Prussia to organise the northern states into a federation that excluded Austria.'],
      ['1871', 'German Empire proclaimed', 'Following the war with France, the southern states joined the new empire and Wilhelm I was proclaimed German emperor at Versailles.']
    ]
  },
  {
    name: 'The League of Nations',
    topic: 'league',
    events: [
      ['1920', 'The League begins work', 'The League aimed to settle international disputes through collective action. The United States never joined.'],
      ['1921', 'Åland Islands dispute', 'The League awarded the islands to Finland with safeguards for their Swedish-speaking inhabitants, and both sides accepted the decision.'],
      ['1931', 'Japan invades Manchuria', 'The League sent a commission to investigate. Japan rejected its conclusions and announced its withdrawal from the League in 1933.'],
      ['1935', 'Italy invades Abyssinia', 'League members imposed some sanctions but did not stop the invasion. The crisis exposed the limits of collective security when major powers disagreed.']
    ]
  },
  {
    name: 'Soviet control',
    topic: 'eastern-europe',
    events: [
      ['1956', 'Hungarian uprising', 'Imre Nagy announced that Hungary would leave the Warsaw Pact. The Soviet Union sent troops and installed a new government.'],
      ['1961', 'Berlin Wall goes up', 'East Germany closed the border between East and West Berlin to stem emigration. The wall made the division of Berlin visible.'],
      ['1968', 'Prague Spring', 'Alexander Dubček’s reforms relaxed some controls. Warsaw Pact troops invaded Czechoslovakia, and Moscow asserted its right to intervene.'],
      ['1989', 'Communist governments lose power', 'Moscow did not send troops to preserve allied governments. Events in Poland, Hungary and East Germany accelerated the collapse of Soviet control.']
    ]
  }
];

const id = (key) => document.getElementById(key);

function choices(container, labels, select) {
  const buttons = labels.map((label, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.append(...label);
    button.addEventListener('click', () => select(index));
    return button;
  });
  container.replaceChildren(...buttons);
  return (current) => buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === current)));
}

const bold = (text) => { const b = document.createElement('b'); b.textContent = text; return b; };

export function mountTimelines({ topicTitles }) {
  const panel = id('history-timeline');
  panel.innerHTML = '<div class="history-timeline-axis" role="group" aria-label="Choose an event"></div><div class="history-timeline-event" aria-live="polite"><h2></h2><p></p><a class="gallery-button"></a></div>';
  const axis = panel.firstElementChild;
  const title = panel.querySelector('h2'), text = panel.querySelector('p'), lesson = panel.querySelector('a');
  const setPeriod = choices(id('history-timeline-tabs'), timelines.map(({ name }) => [name]), render);

  function render(period) {
    const { topic, events } = timelines[period];
    const setEvent = choices(axis, events.map(([year, name]) => [bold(year), name]), select);
    lesson.href = '#history-topic-' + topic;
    lesson.textContent = 'Open the lessons on ' + topicTitles[topic].replace(/^The /, 'the ');
    setPeriod(period);
    function select(step) {
      const [year, name, description] = events[step];
      setEvent(step);
      title.textContent = year + ': ' + name;
      text.textContent = description;
    }
    select(0);
  }
  render(0);

  id('history-hang').innerHTML = exhibits.map(([topic, year, what]) => `<li><a href="#history-topic-${topic}"><span class="history-topic-wall"><span class="hx-frame">${exhibit(topic)}</span></span><b>${year}</b><strong>${topicTitles[topic]}</strong><small>${what}</small></a></li>`).join('');
}
