/* Dialogue acting for the R85 portraits. The original WebP stays in place.
 * Coordinates are in image space at a height of 1000, before mirroring.
 * Each character stores the matching hero pose, eyelid and lip tones, then five poses.
 * Poses contain mouth [x,y,width,rotation,aperture] followed by each eye
 * [x,y,width,height,rotation]. An aperture of -1 denotes a closed smile.
 */
const Acting82 = (() => {
  'use strict';
  const moods = ['serious', 'smile', 'worry', 'angry', 'blink'];
  const cast = {
    sho: ['smile','#f7be96','#f7be99',
      [329,296,40,-3,0, 270,220,48,19,4, 363,211,50,17,-12],
      [310,284,54,-10,-1, 248,214,46,17,-4, 337,197,46,17,-12],
      [303,282,32,-7,7, 246,215,40,22,-11, 327,193,52,22,-14],
      [324,297,51,-9,29, 257,233,44,19,5, 346,218,48,18,-15],
      [315,286,50,-14,-1]],
    ting: ['smile','#ffc4aa','#fecfb8',
      [303,346,29,0,0, 238,276,50,33,10, 345,262,53,35,-12],
      [297,319,53,-10,26, 231,262,45,36,9, 333,242,49,36,-15],
      [284,340,27,2,8, 221,270,43,37,2, 322,248,55,39,-8],
      [309,354,43,-10,32, 238,296,49,31,8, 344,278,55,31,-16],
      [311,359,46,-16,-1]],
    fish: ['smile','#fdcbb2','#fdd4bd',
      [318,312,24,0,0, 252,233,56,38,6, 365,226,54,39,-6],
      [309,277,53,-11,16, 241,216,47,38,6, 345,199,52,39,-11],
      [288,299,23,-6,6, 219,231,44,38,5, 320,205,62,39,-6],
      [317,315,40,-6,22, 243,253,50,35,14, 354,233,52,35,-15],
      [310,321,37,-11,-1]],
    viv: ['serious','#f5c4ab','#f7cab5',
      [352,304,36,-7,0, 287,227,53,25,2, 388,208,57,23,-12],
      [330,277,41,-15,7, 257,215,43,23,-3, 348,190,53,24,-14],
      [304,290,31,1,5, 242,219,39,20,0, 328,201,57,24,-8],
      [336,298,38,-6,19, 261,229,48,23,6, 360,208,55,23,-15],
      [330,300,40,-14,-1]],
    man: ['serious','#f7c1a4','#f8c8af',
      [427,282,37,5,0, 383,196,53,23,14, 487,210,49,22,-3],
      [341,286,45,8,10, 298,204,55,23,18, 402,219,54,22,-4],
      [358,294,29,6,6, 321,203,53,24,15, 418,227,47,23,5],
      [365,305,38,7,24, 325,222,53,23,18, 428,239,55,22,-8],
      [364,309,40,10,-1]],
    lam: ['serious','#f8c1a6','#fac8ae',
      [299,303,38,-7,0, 231,226,51,24,-2, 333,207,53,23,-13],
      [310,316,56,-12,-1, 234,247,55,26,2, 343,219,58,25,-12],
      [285,332,33,-7,6, 210,253,59,26,-4, 317,226,64,29,-11],
      [307,344,40,-7,22, 232,266,57,25,2, 343,244,55,26,-12],
      [306,338,39,-15,-1]],
    snow: ['smile','#fac3a6','#f9c9ae',
      [353,311,30,1,0, 303,235,51,34,10, 409,236,44,32,-7],
      [393,292,73,17,22, 360,220,52,35,17, 461,240,44,32,4],
      [355,314,19,7,6, 318,227,55,35,12, 414,247,44,33,2],
      [352,312,40,11,34, 315,240,55,33,15, 416,257,45,31,-4],
      [355,301,44,17,-1]],
    tak: ['serious','#d19771','#cd9269',
      [353,263,53,1,0, 319,172,43,15,2, 398,177,40,16,7],
      [339,260,62,5,-1, 302,174,42,16,3, 388,181,36,15,7],
      [355,264,46,-8,8, 305,176,42,16,-9, 387,171,37,17,-4],
      [338,283,63,6,27, 317,193,43,16,8, 402,209,39,17,8],
      [349,267,56,11,-1]],
    ken: ['serious','#f4c5a3','#f2c3a3',
      [318,298,44,-6,0, 257,222,41,15,-4, 345,204,48,16,-14],
      [294,295,56,-13,7, 227,226,41,17,-7, 319,205,47,18,-12],
      [277,304,26,1,6, 221,228,39,17,-9, 305,212,49,17,-7],
      [304,306,46,-8,22, 234,241,45,16,1, 325,222,48,18,-15],
      [308,306,43,-12,-1]],
    bin: ['serious','#e4ac87','#d4a186',
      [343,265,54,-3,0, 291,188,40,13,-2, 367,178,40,13,-10],
      [290,249,55,-12,7, 238,187,36,14,-8, 310,170,40,14,-8],
      [320,256,42,-9,9, 261,185,41,15,-12, 341,170,37,15,-9],
      [293,275,55,-5,19, 237,207,37,13,5, 313,194,40,13,-12],
      [290,277,50,-10,-1]],
    dad: ['smile','#f6b891','#f7b992',
      [303,278,39,-4,0, 247,208,41,16,-5, 331,193,44,16,-12],
      [397,273,55,-12,-1, 337,207,41,15,-7, 422,188,44,16,-12],
      [315,270,34,-9,8, 253,201,41,18,-14, 338,179,44,18,-13],
      [315,287,48,-7,19, 249,222,40,16,2, 335,205,45,17,-15],
      [319,287,47,-13,-1]],
    fire: ['smile','#f7a876','#f7a876',
      [319,280,62,-7,0, 259,206,40,14,-6, 343,193,41,13,-10],
      [354,260,81,-13,21, 293,196,38,14,-5, 379,181,40,14,-10],
      [316,276,54,-8,9, 252,209,41,17,-12, 338,185,47,16,-11],
      [325,293,68,-12,21, 257,224,43,14,6, 348,208,42,14,-15],
      [319,275,61,-16,-1]],
    jason: ['serious','#fabc96','#f9bb97',
      [314,274,46,-9,-1, 252,202,40,16,-4, 341,186,44,16,-12],
      [321,260,71,-14,19, 254,204,42,16,-6, 340,181,44,16,-12],
      [349,261,35,-14,7, 286,191,44,19,-14, 371,175,39,18,-13],
      [326,284,47,-10,21, 263,218,42,16,3, 348,200,43,17,-16],
      [302,288,46,-15,-1]],
    lei: ['serious','#f1b897','#efb895',
      [328,284,51,-2,0, 270,200,40,13,-3, 361,192,44,13,-6],
      [295,270,62,-11,-1, 236,196,43,15,-9, 318,182,43,13,-6],
      [317,279,40,-10,9, 257,200,40,15,-10, 344,184,40,15,-8],
      [311,292,55,-6,22, 250,215,39,14,5, 341,201,40,15,-10],
      [300,287,56,-15,-1]]
  };
  const active = new WeakMap();
  const ns = 'http://www.w3.org/2000/svg';

  function pose(src) {
    const match = /(?:^|\/)np(?:80\/dialogue\/(\w+)\/hero|85\/mood\/(\w+)-(\w+))\.webp(?:[?#].*)?$/.exec(src);
    const entry = match && cast[match[1] || match[2]];
    if (!Array.isArray(entry)) return null;
    const index = moods.indexOf(match[3] || entry[0]);
    return index < 0 ? null : {points:entry[3 + index], tone:entry[1], lipsTone:entry[2], angry:index === 3};
  }

  function style(doc) {
    if (doc.getElementById('acting82')) return;
    const css = doc.createElement('style');
    css.id = 'acting82';
    css.textContent = `
      .s80person .face82 {position:absolute; top:0; left:0; width:100%; height:100%; pointer-events:none}
      .s80person.flip .face82 {scale:-1 1}
      .face82 .lid82, .face82 .lip82 {opacity:0}
      @media (prefers-reduced-motion:no-preference) {
        .face82 .lid82 {animation:blink82 4.9s steps(1,end) infinite}
        .s80person.right .lid82 {animation-duration:5.7s; animation-delay:.75s}
        .s80actors.talking82 .s80person.speaking .lip82 {animation:words82 .93s steps(1,end) infinite}
      }
      @keyframes blink82 {38% {opacity:1} 40.3% {opacity:0}}
      @keyframes words82 {
        0%, 24%, 48%, 77% {opacity:1}
        12%, 40%, 58%, 90%, 100% {opacity:0}
      }`;
    doc.head.appendChild(css);
  }

  function eyelid([x,y,w,h,r], tone, side) {
    // Mirror the outer eyelash. Extend the skin tone just past the ink, with
    // the eye crease above the lid and a double-weight line at the outside.
    const lash = h >= 22;
    return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${side*w/100} ${h/100})">
      <path fill="${tone}" stroke="${tone}" stroke-opacity=".4" stroke-width="7" d="M-58 -4 Q-58 -63 -5 -63 Q55 -66 58 -8 Q57 62 5 64 Q-56 64 -58 -4"/>
      <path fill="#75321d" opacity=".14" d="M-53 -17 Q-3 -40 49 -19 Q-4 16 -53 -17"/>
      <g transform="scale(1 ${Math.max(1.06,29/h)})" fill="#2b1617">
        <path d="M-55 -6 Q-10 19 50 -3 Q-12 43 -55 -6"/>
        ${lash ? '<path d="M-59 -7 L-42 -2 L-58 0 L-43 5 L-54 10 L-33 11 L-42 15 L-22 15 L-32 19 L-11 16 Q2 20 21 7 Q-20 14 -59 -7"/>' : ''}
      </g>
    </g>`;
  }

  function lips([x,y,w,r,h], tone, angry) {
    // Match the starting aperture. For shouts, articulate inside the open mouth,
    // while a closed mouth parts without changing the underlying expression.
    const shape = angry
      ? `<path fill="#542128" d="M-39 28 Q0 17 39 27 Q30 86 -2 84 Q-31 85 -39 28"/>
         <path fill="#bf6063" d="M-32 57 Q0 23 32 54 Q21 86 -1 84 Q-22 84 -32 57"/>
         <path fill="#dd8985" d="M-25 61 Q0 30 26 58 Q0 40 -25 61"/>`
      : h >= 15
      ? `<path fill="${tone}" d="M-65 15 Q-60 -56 0 -33 Q66 -57 67 24 Q64 132 0 126 Q-70 140 -65 15"/>
         <path fill="#542329" stroke="#37191d" stroke-width="3" d="M-50 4 Q0 -10 50 4 Q40 66 0 62 Q-44 65 -50 4"/>
         <path fill="#fff5ee" d="M-44 4 Q0 -5 44 5 L36 18 Q0 12 -37 18Z"/>
         <path fill="#ba5b56" d="M-28 45 Q0 25 28 45 Q0 62 -28 45"/>`
      : `<path fill="#6b2b2c" stroke="#492123" stroke-width="3" d="M-50 0 Q0 ${h < 0 ? 7 : -21} 50 0 Q0 ${h < 0 ? 47 : 33} -50 0"/>
         <path fill="#c66c65" d="${h<0 ? 'M-22 16 Q0 5 22 16 Q0 24 -22 16' : 'M-22 10 Q0 -4 22 10 Q0 17 -22 10'}"/>`;
    const width = h > 0 ? w : w * .74;
    const height = h >= 15 ? h : Math.min(34,w * .98);
    return `<g class="lip82" transform="translate(${x} ${y}) rotate(${r}) scale(${width/100} ${height/100})">${shape}</g>`;
  }

  function overlay(img) {
    const face = pose(img.src);
    if (!face || !img.naturalHeight) return;
    const {points, tone, lipsTone, angry} = face;
    const svg = img.ownerDocument.createElementNS(ns, 'svg');
    svg.setAttribute('class','face82');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('viewBox', '0 0 ' + 1000 * img.naturalWidth / img.naturalHeight + ' 1000');
    svg.setAttribute('preserveAspectRatio','xMidYMin meet');
    const eyes = points.length === 5 ? '' :
      '<g class="lid82">' + eyelid(points.slice(5,10),tone,1) + eyelid(points.slice(10),tone,-1) + '</g>';
    svg.innerHTML = eyes + lips(points,lipsTone,angry);
    img.after(svg);
    return svg;
  }

  function stop(actors) {
    const previous = active.get(actors);
    if (previous) {
      previous.forEach(entry => entry.dispose());
      active.delete(actors);
    }
  }

  function watch(img) {
    let svg;
    const clear = () => { if (svg) svg.remove(); svg = undefined; };
    function refresh() {
      clear();
      svg = overlay(img);
    }
    img.addEventListener('load',refresh);
    img.addEventListener('error',clear);
    if (img.complete) refresh();
    return {
      img, src:img.src,
      dispose() {
        clear();
        img.removeEventListener('load',refresh);
        img.removeEventListener('error',clear);
      }
    };
  }

  function bind(actors, reduced) {
    if (!actors || !actors.querySelectorAll || !actors.ownerDocument?.createElementNS) return;
    if (reduced) return stop(actors);
    const images = Array.from(actors.querySelectorAll('.s80person img'));
    const previous = active.get(actors);
    if (previous && previous.length === images.length &&
      previous.every((entry,i) => entry.img === images[i] && entry.src === images[i].src)) return;
    stop(actors);
    if (images.length) {
      style(actors.ownerDocument);
      active.set(actors,images.map(watch));
    }
  }
  return {bind,stop};
})();
