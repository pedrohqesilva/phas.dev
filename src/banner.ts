// The welcome banner: the >PHAS pixel logo, drawn as SVG so it is sharp at any size and takes the theme's
// colours. Next to it, a pixel server rack. The same logo as an image, for e-mail: public/logo-phas-pixel.png.

// The logo's three layers, bottom to top, in its own units: the double-line shadow, the outline (a solid
// shape, so no gap shows between it and the letters) and the letters.
const LOGO = {
  width: 1824,
  /** Down to the letters' feet; the shadow goes on to `height`. */
  letters: 732,
  height: 763,
  shadow:
    "M671 30h30v145h-5v-140h-25zM1086 30h30v53h-5v-48h-25zM1288 32h28v41h12v38h4v3h-9v-36h-12v-41h-23zM671 44h16v106h-5v-101h-11zM1086 44h16v75h-5v-70h-11zM1300 46h2v36h-2zM1737 83h14v3h-14zM1753 100h14v11h-5v-6h-9zM1783 117v28h12v38h13v60h-46v10h-41v4h-46v-30h6v25h35v-4h41v-10h46v-50h-12v-38h-13v-28h-11v-5zM1592 136v5h-76v20h-30v26h-19v35h-5v-40h19v-26h30v-20zM512 148v2h-201v220h-5v-225h163v3zM1476 244v-49h18v-25h31v-20h98v17h17v5h-20v-17h-90v20h-31v25h-18v44zM319 370v-211h185v16h28v5h-33v-15h-175v205zM1794 197v32h-46v10h-46v4h-12v-15h4v11h8v-5h41v-10h47v-27zM1224 239v19h-8v37h-11v36h-12v37h-11v36h-11v36h-10v8h-5v-13h11v-36h10v-36h12v-37h11v-36h11v-36h10v-15zM1229 276v33h-11v37h-11v36h-11v37h-11v30h-5v-35h11v-37h11v-36h11v-37h11v-28zM813 332h26v5h-26zM839 346v5h-13v21h-12v19h-13v19h-10v18h-12v17h-92v298h-117v-17h5v12h107v-298h92v-17h13v-18h12v-19h11v-20h12v-20zM1410 383h5v12h13v35h12v37h12v36h11v36h12v36h11v17h-5v-12h-11v-36h-12v-36h-11v-36h-12v-37h-12v-35h-13zM1421 388h22v16h23v15h36v14h40v15h40v15h40v15h21v5h-26v-15h-40v-15h-40v-15h-40v-14h-36v-15h-23v-16h-17zM1784 418v16h13v24h13v36h14v115h-14v38h-15v27h-14v15h-15v15h-16v16h-19v14h-31v15h-44v14h-118v-5h113v-14h44v-15h31v-14h19v-16h16v-15h15v-15h14v-27h15v-37h14v-106h-14v-37h-12v-23h-12v-17h-12v-4zM805 428v14h-12v17h-92v298h-146v-31h6v26h135v-298h92v-17h12v-9zM831 429h7v1l-13 24h123v5h-132zM841 445l8-17h6l-6 12h98v5zM533 498v5h-38v10h-185v230h-116v-16h5v11h107v-230h184v-10zM1810 508v88h-14v37h-15v27h-14v15h-14v15h-16v16h-19v14h-32v15h-43v15h-107v7h-149l-6-27v-1l10 23h139l-4-19h5v11h107v-14h43v-15h32v-15h19v-15h16v-15h14v-15h15v-27h14v-37h14v-79h-4v-4zM533 512v5h-25v10h-184v230h-145v-31h6v26h134v-230h184v-10zM963 743l5-17h4v12h125v-156h219v5h-214v156zM1317 601h-201v156h-172l9-29h5l-7 24h160v-156h206zM1395 726h6v12h111v-8h6v13h-119z",
  edge: "M1465 0h164v17h43v17h31v17h17v16h17v19h16v26h14v38h12v62h-46v10h-39v6h-44v-43h-10v-22h-17v-20h-31v-19h-91v19h-31v26h-18v52h16v23h16v16h23v16h40v16h43v15h43v16h40v17h31v16h21v16h17v16h14v16h13v22h12v35h13v117h-13v38h-15v25h-11v14h-16v17h-16v15h-19v15h-33v16h-43v14h-104v-37h-12v-36h-11v-35h-11v-32h27v16h81v-16h29v-16h16v-26h17v-53h-17v-24h-15v-15h-28v-15h-39v-14h-41v-15h-40v-14h-37v-15h-24v-13l-8-10v-28h-11v-36h-11v-36h-12v-36h-11v-36h-11v-36h-12v-35h-10v-8h8v-24h15v-20h17v-16h17v-17h32v-17h43zM523 8v17h47v17h31v15h18v16h17v17h16v17h13v18h12v24h15v38h14v129h-14v38h-15v24h-12v18h-13v17h-16v17h-17v14h-18v14h-26v14h-41v14h-55v10h-185v230h-137v-276h15v-16h16v-16h15v-17h16v-16h15v-35h-15v-16h-16v-16h-15v-17h-16v-16h-15v-277zM555 8h115v85h-3v-15h-16v-16h-14v-13h-14v-14h-14v-6h-24v-17h-30zM948 8h138v718h-134h0h-32v-29h11v-36h12v-35h5v-198h-155v-14h8v-22h13v-20h12v-21h13v-21h13v-21h96zM1137 8h151v38h12v37h13v36h11v37h12v36h11v36h11v37h12v36h11v36h11v36h11v35h11v36h11v37h12v36h11v36h12v36h11v36h11v36h11v36h10v29h-142v-19h-11v-35h-11v-37h-11v-34h-11v-31h-210v-451h6v-36h11v-37h13zM294 133v237h175v-15h45v-18h19v-171h-19v-18h-45v-15zM1214 203h-3v36h-10v37h-12v36h-11v36h-11v37h-11v36h-11v28h135v-28h-11v-36h-11v-37h-11v-37h-11v-35h-12v-37h-10zM33 205h32v16h16v16h16v16h17v16h16v16h16v16h16v17h16v16h17v16h16v35h-16v16h-17v17h-16v16h-16v16h-16v16h-16v16h-17v16h-16v17h-16v16h-32v-17h-16v-16h-17v-39h16v-16h17v-17h17v-16h16v-17h17v-18h16v-16h-16v-17h-17v-17h-17v-16h-16v-16h-17v-17h-16v-39h16v-16h17zM824 309v18h-11v24h-13v19h-12v20h-12v19h-11v19h-95v298h-137v-228h19v-11h37v-15h23v-14h24v-16h15v-16h16v-18h13v-17h12v-23h14v-38h14v-21z",
  blocks:
    "M1475 10h144v17h43v17h31v16h18v17h17v19h15v25h15v39h11v42h-46v10h-39v6h-24v-41h-10v-24h-17v-20h-31v-19h-111v19h-30v27h-19v71h16v23h16v16h24v15h40v16h43v16h42v16h41v17h31v15h20v17h18v16h13v16h13v21h12v36h13v97h-13v38h-14v25h-12v15h-15v16h-17v15h-19v16h-33v15h-42v14h-96v-27h-11v-36h-11v-35h-11v-22h17v16h100v-16h30v-16h16v-27h16v-72h-16v-23h-16v-16h-27v-15h-39v-14h-42v-15h-40v-14h-36v-15h-24v-13h-18v-28h-11v-36h-11v-36h-12v-36h-11v-36h-11v-36h-12v-32h7v-26h16v-19h17v-17h17v-16h32v-17h43zM561 35v16h30v16h18v16h18v17h16v17h12v18h13v24h14v38h14v110h-14v38h-14v24h-13v17h-12v17h-17v17h-16v15h-18v13h-27v15h-41v13h-55v10h-185v230h-117v-266h5v-16h16v-16h15v-17h16v-16h15v-35h-15v-16h-16v-16h-15v-17h-16v-16h-5v-267h347v17zM585 18h75v60h-9v-16h-14v-13h-14v-14h-14v-6h-24zM958 18h118v698h-118v-298h-148v-16h13v-21h12v-20h14v-22h13v-20h96zM1147 18h131v38h13v36h12v37h12v36h11v37h11v36h11v36h12v36h11v36h11v36h11v36h11v36h12v36h11v36h12v36h11v36h11v36h11v36h11v36h11v10h-123v-18h-11v-36h-11v-36h-12v-36h-11v-30h-219v-431h15v-37h12v-36h13zM284 123v257h195v-16h45v-17h20v-17h16v-32h18v-93h-18v-31h-16v-18h-20v-17h-45v-16zM543 183h8v32h17v74h-17v31h-8zM1202 193v37h-11v36h-11v37h-12v36h-11v37h-11v36h-11v37h-8v10h171v-10h-8v-37h-11v-36h-11v-37h-11v-36h-12v-37h-10v-36h-12v-37zM42 214h13v16h17v17h16v16h17v15h16v17h16v16h16v16h16v17h17v16h15v15h-16v17h-16v16h-16v16h-16v16h-16v16h-17v16h-16v16h-16v17h-16v16h-14v-16h-16v-17h-17v-19h17v-17h16v-17h17v-16h17v-17h16v-17h17v-35h-17v-17h-16v-17h-17v-16h-17v-17h-16v-17h-16v-19h16v-17h16zM720 319h83v23h-12v19h-12v20h-12v19h-12v18h-88v-10h13v-17h12v-23h14v-38h14zM661 426v290h-118v-218h9v-11h37v-15h23v-14h24v-16h15v-16zM948 671v45h-18v-10h11v-35z",
};

// Pixel server rack, 5 units per pixel. 'o' marks the status LEDs, which blink. 13 pixels wide, so it
// spans the "[ ok ]" column of the boot lines; 20 tall, the height of the letters.
const RACK = `
.###########.
#...........#
#.#.#...o.o.#
#...........#
.###########.
.............
.###########.
#...........#
#.#.#...o.o.#
#...........#
.###########.
.............
.###########.
#...........#
#.#.#...o.o.#
#...........#
.###########.
.....###.....
.....###.....
..#########..`;
const PX = 5;

const rows = (art: string) => art.split("\n").filter(Boolean);

function rack() {
  let body = "";
  const leds: string[] = [];
  rows(RACK).forEach((row, r) => {
    const y = r * PX;
    for (const m of row.matchAll(/#+/g))
      body += `M${m.index! * PX} ${y}h${m[0].length * PX}v${PX}h-${m[0].length * PX}z`;
    for (const m of row.matchAll(/o/g))
      leds.push(
        `<rect class="led" x="${m.index! * PX}" y="${y}" width="${PX}" height="${PX}"/>`,
      );
  });
  return { body, leds: leds.join("") };
}

// The logo starts where the boot lines' text does, after "[ ok ] ", and its letters are as tall as the rack.
const LOGO_X = 83;
const SCALE = (rows(RACK).length * PX) / LOGO.letters;
const WIDTH = Math.ceil(LOGO_X + LOGO.width * SCALE);
const HEIGHT = Math.ceil(LOGO.height * SCALE);

export function bannerSvg(): string {
  const { body, leds } = rack();
  return `<svg class="banner" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="PHAS">
  <path class="rack" d="${body}"/>${leds}
  <g transform="translate(${LOGO_X}) scale(${SCALE.toFixed(5)})">
    <path class="shadow" d="${LOGO.shadow}"/>
    <path class="edge" d="${LOGO.edge}"/>
    <path class="blocks" d="${LOGO.blocks}"/>
  </g>
</svg>`;
}

export function banner(): SVGSVGElement {
  const tpl = document.createElement("template");
  tpl.innerHTML = bannerSvg();
  return tpl.content.firstElementChild as SVGSVGElement;
}
