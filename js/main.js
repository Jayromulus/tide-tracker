const addStorm = document.getElementById('add-storm');
const subStorm = document.getElementById('sub-storm');
const addTide = document.getElementById('add-tide');
const subTide = document.getElementById('sub-tide');
const addMana = document.getElementById('add-mana');
const subMana = document.getElementById('sub-mana');

const stormOutput = document.getElementById('storm-output');
const tideOutput = document.getElementById('tide-output');
const manaOutput = document.getElementById('mana-output');

let stormCount = tideCount = manaCount = 0;
const lib = {
  storm: [stormCount, stormOutput],
  tide: [tideCount, tideOutput],
  mana: [manaCount, manaOutput],
}
const controls = [addStorm, subStorm, addTide, subTide, addMana, subMana];

function render() {
  for (info in lib)
    if (lib[info][0] > 9) {
      lib[info][1].classList.contains('single') ? lib[info][1].classList.remove('single') : null;
      lib[info][1].innerText = lib[info][0];
    } else {
      !lib[info][1].classList.contains('single') ? lib[info][1].classList.add('single') : null;
      lib[info][1].innerText = lib[info][0];
    }
}

//! look for a way to make it so the functions swap buttons when the
//! page orientation flips from landscape to portrait, to make it less
//! awkward to remember which side adds.
for (index in controls) {
  (window.screen.width < 600)
  const key = Math.floor(index / 2);
  const list = Object.keys(lib);
  if (index % 2 == 1) {
  // if (index % 2 == window.screen.width < 600 ? 0 : 1) {
    controls[index].addEventListener('mousedown', e => {
      e.preventDefault();
      lib[list[key]][0] > 0 ? lib[list[key]][0]-- : null;
      render()
    })
  } else {
    controls[index].addEventListener('mousedown', e => {
      e.preventDefault();
      console.log(list[key])
      lib[list[key]][0]++;
      render()
    })
  }
}

window.onload = () => render();