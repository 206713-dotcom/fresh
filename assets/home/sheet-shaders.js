const freshSheetShaders = {
  vertex: `
    attribute vec2 aPosition;

    void main() {
      gl_Position = vec4(aPosition, 0.0, 1.0);
    }
  `,
  fragment: `
    precision highp float;

    uniform vec2 uResolution;
    uniform float uLayout;
    uniform float uProgress;

    const float CAMERA = 4.5;
    const float BEVEL = 0.006;
    const vec2 PAPER_MIN = vec2(-1.62, -1.10);
    const vec2 PAPER_MAX = vec2(1.92, 1.10);

    struct Face {
      vec3 anchor;
      vec3 across;
      vec3 normal;
      float originV;
      float materialScale;
    };
    struct Hit {
      vec2 uv;
      float acrossCrease;
      float paperEdge;
      float faceEdge;
      float distance;
    };

    vec3 tiltedAcross(vec3 axis, float angle) {
      return vec3(vec2(-axis.y, axis.x) * cos(angle), sin(angle));
    }

    vec3 pitchTowardReader(vec3 point, float angle) {
      float c = cos(angle), s = sin(angle);
      return vec3(point.x, c * point.y - s * point.z, s * point.y + c * point.z);
    }

    Face face(vec3 hinge, vec3 axis, vec3 across, float materialV, float materialScale) {
      return Face(hinge, across, cross(axis, across), materialV, materialScale);
    }

    vec2 paperUV(float u, float v) {
      // The crease cuts diagonally across the uncreased, rectangular sheet.
      const float c = 0.9523336, s = 0.3050586;
      return vec2(c * u - s * v - 0.11, s * u + c * v - 0.06);
    }

    Hit intersectFace(vec3 origin, vec3 ray, vec3 axis, Face surface, vec2 limits) {
      float denominator = dot(ray, surface.normal);
      float distance = dot(surface.anchor - origin, surface.normal) / denominator;
      vec3 point = origin + distance * ray - surface.anchor;
      float v = dot(point, surface.across) * surface.materialScale + surface.originV;
      vec2 uv = paperUV(dot(point, axis), v);
      vec2 edge = min(uv - PAPER_MIN, PAPER_MAX - uv);
      return Hit(uv, v, min(edge.x, edge.y), min(v - limits.x, limits.y - v), distance);
    }

    float projectedEdge(Hit hit) {
      return hit.distance > 0.0 ? min(hit.paperEdge, hit.faceEdge) : -100.0;
    }

    float stroke(float distance, float width, float aa) {
      return 1.0 - smoothstep(width, width + aa, abs(distance));
    }

    float grid(vec2 p, vec2 pixel) {
      const float stepSize = 0.125;
      vec2 distance = abs(fract(p / stepSize + 0.5) - 0.5) * stepSize;
      vec2 lines = 1.0 - smoothstep(vec2(0.0018), vec2(0.0018) + pixel * 0.8, distance);
      lines *= 1.0 - smoothstep(vec2(stepSize * 0.18), vec2(stepSize * 0.48), pixel);
      return max(lines.x, lines.y);
    }

    float fiber(vec2 cell) {
      vec3 seed = fract(vec3(cell.xyx) * 0.1031);
      seed += dot(seed, seed.yzx + 33.33);
      return fract((seed.x + seed.y) * seed.z);
    }

    float grain(vec2 uv, float footprint) {
      vec2 p = uv * vec2(113.0, 151.0);
      vec2 cell = floor(p);
      vec2 weight = smoothstep(vec2(0.0), vec2(1.0), fract(p));
      float rowA = mix(fiber(cell), fiber(cell + vec2(1.0, 0.0)), weight.x);
      float rowB = mix(fiber(cell + vec2(0.0, 1.0)), fiber(cell + vec2(1.0, 1.0)), weight.x);
      return (mix(rowA, rowB, weight.y) - 0.5)
        * (1.0 - smoothstep(0.0044, 0.012, footprint));
    }

    vec3 material(Hit hit, vec3 normal, vec3 light, vec3 view, vec2 pixel, float upper, float tilt) {
      float shade = smoothstep(0.03, 0.93, dot(normal, light));
      vec3 ivory = mix(vec3(0.82, 0.78, 0.67), vec3(0.936, 0.887, 0.748), shade);
      float bounce = 1.0 - smoothstep(0.06, 1.18, abs(hit.acrossCrease));
      vec3 reflected = mix(vec3(0.25, 0.38, 0.31), vec3(0.47, 0.56, 0.44), bounce);
      reflected += vec3(0.045, 0.037, 0.015) * tilt;
      vec3 stock = ivory * mix(reflected, vec3(1.0), upper);
      float footprint = max(pixel.x, pixel.y);
      float tooth = grain(hit.uv, footprint);
      float crease = 1.0 - smoothstep(0.004, 0.028, abs(hit.acrossCrease));
      stock += vec3(tooth * 0.046);
      stock += crease * (0.026 + 0.064 * tilt) * vec3(1.0, 0.94, 0.77);
      float lines = grid(hit.uv, pixel) * smoothstep(0.08, 0.38, abs(dot(normal, view)));
      stock *= 1.0 - lines * 0.105;
      float graphite = (hit.uv.x + 0.52 - 0.61 * hit.uv.y) * 0.8536;
      float run = 1.0 - smoothstep(0.89, 0.90, abs(hit.uv.y + 0.02));
      stock = mix(stock, vec3(0.21, 0.235, 0.198) * (0.58 + 0.42 * upper),
        run * stroke(graphite, 0.0048, footprint) * 0.93);
      vec2 mark = hit.uv - vec2(-0.072, 0.728);
      float ink = stroke(length(mark) - 0.027, 0.0023, footprint);
      ink *= 1.0 - smoothstep(0.007, 0.014, mark.x + mark.y);
      stock = mix(stock, vec3(0.622, 0.276, 0.132), ink);
      return stock;
    }

    void main() {
      bool mobile = uLayout > 1.5;
      bool tablet = uLayout > 0.5 && !mobile;
      float viewHeight = mobile ? 2.98 : tablet ? 3.62 : 2.72;
      float anchorX = mobile ? -2.20 : tablet ? -0.81 : -1.87;
      float anchorY = mobile ? -0.36 : 0.02;
      vec2 p = (gl_FragCoord.xy - uResolution * vec2(1.0, 0.5)) * (viewHeight / uResolution.y);

      // Recompute the whole pose from the current scroll position. The fold
      // opens first, and the sheet turns so its nearest edge approaches a rule.
      float travel = smoothstep(0.0, 1.0, uProgress);
      float opened = mobile ? smoothstep(0.0, 1.0, uProgress) : smoothstep(0.0, 0.5, uProgress);
      float levelled = mobile ? 0.0 : smoothstep(0.5, 1.0, uProgress);
      float azimuth = mix(0.39, mobile ? 0.322 : 0.295, levelled);
      vec3 drift = mobile ? vec3(0.10, -0.025, -0.055) : vec3(0.24, -0.24, -0.12);
      // Ease the paper lower during the opening, so the lifted corner stays under the navigation.
      float openingDrop = mobile ? 0.0 : 0.45 * opened * (1.0 - levelled);
      vec3 hinge = vec3(anchorX, anchorY - openingDrop, 0.0) + drift * travel;
      vec3 flatAxis = vec3(cos(azimuth), sin(azimuth), 0.0);
      float pitch = (mobile ? 0.08727 : 0.17453) * opened * (1.0 - levelled);
      vec3 axis = pitchTowardReader(flatAxis, pitch);
      float openAngle = -0.52 + (mobile ? 0.29671 : 0.61087) * opened;
      vec3 upperAcross = pitchTowardReader(tiltedAcross(flatAxis, openAngle), pitch);
      vec3 lowerAcross = pitchTowardReader(tiltedAcross(flatAxis, 0.82), pitch);
      // Trim both planes around their common crease axis, then bridge their
      // edges with one bevel that spans the missing paper coordinates exactly.
      vec3 upperEdge = hinge + upperAcross * BEVEL;
      vec3 lowerEdge = hinge - lowerAcross * BEVEL;
      vec3 span = upperEdge - lowerEdge;
      Face upper = face(upperEdge, axis, upperAcross, BEVEL, 1.0);
      Face lower = face(lowerEdge, axis, lowerAcross, -BEVEL, 1.0);
      Face bevel = face(lowerEdge, axis, normalize(span), -BEVEL, 2.0 * BEVEL / length(span));
      vec3 eye = vec3(0.0, 0.0, CAMERA);
      vec3 ray = vec3(p, -CAMERA);
      vec3 light = normalize(vec3(-0.53, 0.65, 0.90));

      // Project the same three joined faces onto the backplane for the cast shadow.
      // Keep the receiving plane behind every corner of the moving sheet.
      // Bringing it closer as the fold opens shortens the projected shadow.
      float backdrop = mix(-1.65, -1.42, opened);
      vec3 floorPoint = eye + (CAMERA - backdrop) / CAMERA * ray;
      Hit upperShadow = intersectFace(floorPoint, light, axis, upper, vec2(BEVEL, 4.0));
      Hit lowerShadow = intersectFace(floorPoint, light, axis, lower, vec2(-4.0, -BEVEL));
      Hit bevelShadow = intersectFace(floorPoint, light, axis, bevel, vec2(-BEVEL, BEVEL));
      float penumbra = max(projectedEdge(upperShadow),
        max(projectedEdge(lowerShadow), projectedEdge(bevelShadow)));
      float softness = mix(1.0, 1.32, opened);
      float castShadow = 0.18 * smoothstep(-1.30 * softness, 0.20 * softness, penumbra)
        + 0.17 * smoothstep(-0.62 * softness, 0.28 * softness, penumbra);

      Hit top = intersectFace(eye, ray, axis, upper, vec2(BEVEL, 4.0));
      Hit bottom = intersectFace(eye, ray, axis, lower, vec2(-4.0, -BEVEL));
      Hit seam = intersectFace(eye, ray, axis, bevel, vec2(-BEVEL, BEVEL));
      vec3 normal = bevel.normal;
      float upperStock = 0.5;
      Hit hit = seam;
      if (top.faceEdge > seam.faceEdge && top.faceEdge >= bottom.faceEdge) {
        hit = top;
        normal = upper.normal;
        upperStock = 1.0;
      } else if (bottom.faceEdge > seam.faceEdge) {
        hit = bottom;
        normal = lower.normal;
        upperStock = 0.0;
      }

      float fallbackPixel = viewHeight / uResolution.y;
      vec2 pixel = vec2(fallbackPixel * 1.2);
      #ifdef GL_OES_standard_derivatives
        // At a face switch the UV derivative can span two distant intersections.
        pixel = clamp(fwidth(hit.uv), vec2(fallbackPixel * 0.65), vec2(fallbackPixel * 4.0));
      #endif
      float edge = min(hit.paperEdge, hit.faceEdge);
      float coverage = smoothstep(-max(pixel.x, pixel.y) * 0.8, 0.0, edge);
      vec3 sheet = material(hit, normal, light, normalize(-ray), pixel, upperStock, opened * (1.0 - levelled));

      // Write premultiplied colour so the viewport background shows through the cast shadow.
      vec3 blackInk = vec3(0.010, 0.023, 0.019);
      float contact = (mobile ? 0.03 : 0.08) * smoothstep(-0.35 * softness, 0.0, edge);
      float shadow = 1.0 - (1.0 - castShadow) * (1.0 - contact);
      gl_FragColor = vec4(mix(blackInk * shadow, sheet, coverage), mix(shadow, 1.0, coverage));
    }
  `,
};
