(window.PB_DEMO = window.PB_DEMO || {})['gcse-lenses'] = [
  { after: 2, sim: 'lens', title: 'Real images: camera, copier, projector', steps: [
      { do: [{ set: { 'Object distance': 25 } }], say: 'The object stands 25 centimetres from a converging lens of focal length 10 centimetres: beyond 2F.', note: 'f = 10 cm · object at u = 25 cm, beyond 2F' },
      { say: 'Follow the rays from the top of the object. The one parallel to the axis bends through F on the far side. The one through the centre goes straight on. The one through the near F comes out parallel.', note: 'Parallel → through F · centre → straight · through F → parallel' },
      { say: 'Where they cross, the top of the image forms: 16.7 centimetres behind the lens, upside down and smaller, with a magnification of 0.667. Light really meets there, so it is a real image: a camera or an eye.', note: 'v = 16.7 cm · real, inverted, smaller (×0.667)' },
      { say: 'Predict: as I move the object closer to the lens, what happens to the image?', note: 'Predict: object moves closer?' },
      { do: [{ set: { 'Object distance': 20 }, secs: 2 }], say: 'At 2F, 20 centimetres away, the image is also at 2F on the other side, 20 centimetres, and the same size: a magnification of 1.', note: 'u = 2F = 20 cm → v = 20 cm, same size (×1.00)' },
      { do: [{ set: { 'Object distance': 15 }, secs: 2 }], say: 'Closer still, at 15 centimetres, between F and 2F, the image moves out to 30 centimetres and is twice as tall. That is a projector.', note: 'u = 15 cm → v = 30 cm, ×2.00: a projector' },
      { say: 'As the object comes in towards F, the image rushes further away and grows larger, and it stays real and upside down the whole time.', note: 'Object nearer F → image further, bigger, still real' }
    ] },
  { after: 3, sim: 'lens', title: 'Inside F: the magnifying glass', steps: [
      { do: [{ set: { 'Object distance': 15 } }], say: 'The object is 15 centimetres from the lens, outside F, so the image is real and upside down on the far side.', note: 'u = 15 cm: real, inverted image' },
      { say: 'Predict: what happens when the object moves inside the focal length, closer than 10 centimetres?', note: 'Predict: object inside F?' },
      { do: [{ set: { 'Object distance': 10 }, secs: 2 }], say: 'Exactly at F, the rays leave the lens parallel. They never meet, so no image forms at all.', note: 'u = F: rays parallel, no image' },
      { do: [{ set: { 'Object distance': 8 } }], say: 'Inside F, at 8 centimetres, the rays leave the lens still spreading apart. They never meet on the far side, so there is no real image.', note: 'u = 8 cm: rays spread out after the lens' },
      { say: 'But trace them backwards, along the dashed lines, and they seem to come from a point behind the object. That is a virtual image: upright, 5 times as tall, and 40 centimetres from the lens on the same side.', note: 'Virtual, upright, ×5.00, 40 cm on the object’s side' },
      { do: [{ set: { 'Object distance': 5 } }], say: 'Move the lens closer, so the object is 5 centimetres away, and the virtual image shrinks to twice the object’s height, 10 centimetres from the lens.', note: 'u = 5 cm → virtual, ×2.00, 10 cm away' },
      { say: 'Your eye collects the spreading rays and sees this enlarged, upright image. That is a magnifying glass. It cannot be caught on a screen, because no light actually reaches the place where it seems to be.', note: 'Magnifying glass: virtual image, not on a screen' }
    ] }
];
