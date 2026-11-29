function mcqBankView() {
  return `<div class="mcq-bank">
    <div class="mcq-bank-tools">
      <label>Literature section <select id="section"></select></label>
      <form id="jump" class="actions">
        <label>Question number <input id="question-number" type="number" min="1" value="1" required></label>
        <button class="secondary" type="submit">Go</button>
      </form>
    </div>
    <p id="position" class="mcq-position" role="status"></p>
    <div class="mcq-bank-grid">
      <section class="mcq-passage" aria-labelledby="passage-title">
        <h2 id="passage-title"></h2>
        <p id="passage"></p>
      </section>
      <form id="quiz" class="mcq-bank-question">
        <fieldset>
          <legend id="prompt"></legend>
          <div id="choices" class="mcq-choices"></div>
        </fieldset>
        <button id="check" class="primary" type="submit">Check answer</button>
        <p id="feedback" role="status"></p>
        <div class="actions mcq-pager">
          <button id="previous" class="secondary" type="button">Previous</button>
          <button id="next" class="secondary" type="button">Next question</button>
        </div>
      </form>
    </div>
  </div>`;
}

function wireLiteratureBank(section) {
  const root = $(".mcq-bank");
  import("../subjects/english/section-quiz.mjs?v=techniques").then(({wireSectionQuiz}) => {
    if (root.isConnected) wireSectionQuiz(root,"literature",section);
  }).catch(()=>{
    if (root.isConnected) root.querySelector("#position").textContent = "The question bank could not load. Try reloading the page.";
  });
}
