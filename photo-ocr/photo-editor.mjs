import { transformImage } from './scan.mjs';

export async function createPhotoEditor(url, label, onChange) {
  const image = new Image();
  image.src = url;
  await image.decode();
  let turns = 0;
  const root = document.createElement('div');
  root.className = 'photo-ocr-editor';
  const preview = document.createElement('img');
  preview.alt = label;
  const controls = document.createElement('div');
  controls.className = 'photo-ocr-tools';
  const rotate = document.createElement('button');
  rotate.type = 'button';
  rotate.textContent = 'Rotate 90°';
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.textContent = 'Reset photo';
  controls.append(rotate, reset);
  const crop = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = 'Crop photo';
  const fields = document.createElement('div');
  fields.className = 'photo-ocr-margins';
  const inputs = ['Top', 'Right', 'Bottom', 'Left'].map(side => {
    const field = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'number';
    input.min = '0';
    input.max = '45';
    input.value = '0';
    field.append(side + ' (%) ', input);
    fields.append(field);
    return input;
  });
  crop.append(summary, fields);
  root.append(preview, controls, crop);

  function render(maxSide) {
    const margins = inputs.map(input => Math.min(45, Math.max(0, input.valueAsNumber || 0)));
    // Controls describe the visible edges after rotation.
    const sourceMargins = margins.map((_, index) => margins[(index + turns) % 4]);
    return transformImage(image, turns, sourceMargins, maxSide);
  }

  function update() {
    preview.src = render(720).toDataURL('image/jpeg', .83);
  }

  rotate.onclick = () => {
    turns = (turns + 1) % 4;
    const values = inputs.map(input => input.value);
    inputs.forEach((input, index) => { input.value = values[(index + 3) % 4]; });
    update();
    onChange();
  };
  reset.onclick = () => {
    turns = 0;
    inputs.forEach(input => { input.value = '0'; });
    update();
    onChange();
  };
  fields.addEventListener('change', event => {
    const input = event.target;
    input.value = String(Math.min(45, Math.max(0, input.valueAsNumber || 0)));
    update();
    onChange();
  });
  update();
  return {
    root,
    render,
    setDisabled(disabled) {
      for (const element of [rotate, reset, ...inputs]) element.disabled = disabled;
    }
  };
}
