const body = document.getElementsByTagName('body')[0];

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
  // const isPortrait = window.screen.orientation.type == 'portrait-primary' || window.screen.orientation.type == 'portrait-secondary';
  // const isLandscape = window.screen.orientation.type == 'landscape-primary' || window.screen.orientation.type == 'landscape-secondary';

  // if (body.classList.contains('column') && isLandscape) {
  //   body.classList.remove('column');
  //   body.classList.add('row');
  // } else if (body.classList.contains('row') && isPortrait) {
  //   body.classList.remove('row');
  //   body.classList.add('column');
  // }

  for (info in lib)
    if (lib[info][0] > 9) {
      lib[info][1].classList.contains('single') ? lib[info][1].classList.remove('single') : null;
      lib[info][1].innerText = lib[info][0];
    } else {
      !lib[info][1].classList.contains('single') ? lib[info][1].classList.add('single') : null;
      lib[info][1].innerText = lib[info][0];
    }
}

function subOne(e, list, key) {
  e.preventDefault();
  lib[list[key]][0] > 0 ? lib[list[key]][0]-- : null;
  render()
}

function addOne(e, list, key) {
  e.preventDefault();
  console.log(list[key])
  lib[list[key]][0]++;
  render()
}

for (index in controls) {
  (window.screen.width < 600)
  const key = Math.floor(index / 2);
  const list = Object.keys(lib);
  if (index % 2 == 1) {
    controls[index].removeEventListener('mousedown', e => subOne(e, list, key))
    controls[index].addEventListener('mousedown', e => subOne(e, list, key))
  } else {
    controls[index].removeEventListener('mousedown', e => addOne(e, list, key))
    controls[index].addEventListener('mousedown', e => addOne(e, list, key))
  }
}

window.onload = render;
screen.orientation.addEventListener('change', render);