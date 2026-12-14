const search = document.querySelector('#search');
let groups = Array.from(document.querySelectorAll('.group'));
const result = document.querySelector('#result');
function updateCatalogue() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const group of groups) {
    const category = group.querySelector('h2').textContent.toLowerCase();
    const rows = Array.from(group.querySelectorAll('li'));
    for (const row of rows) {
      const product = [row.querySelector('strong').textContent, row.dataset.search, row.querySelector('p')?.textContent].filter(Boolean).join(' ').toLowerCase();
      row.hidden = !product.includes(query) && !category.includes(query);
      if (!row.hidden) count++;
    }
    group.hidden = rows.every(row => row.hidden);
  }
  result.textContent = query ? (count ? count+' matching products' : 'No matching products. Try a different product name.') : '';
}
search.addEventListener('input', updateCatalogue);

const viewer = document.getElementById('viewer');
const stage = document.getElementById('stage');
const previous = document.getElementById('prev-view');
const next = document.getElementById('next-view');
let activeRow;
let position = 0;

function showMedia(index) {
  const gallery = productGalleries[activeRow.dataset.product];
  position = (index + gallery.media.length) % gallery.media.length;
  const item = gallery.media[position];
  const node = document.createElement(item.video ? 'video' : 'img');
  if (item.video) {
    node.controls = true;
    node.playsInline = true;
    node.poster = item.image;
    node.src = item.video;
  } else {
    node.src = item.image;
    node.alt = gallery.name + ' · ' + item.label;
  }
  stage.replaceChildren(node);
  document.getElementById('viewer-title').textContent = gallery.name;
  document.getElementById('view-label').textContent = item.label;
  previous.hidden = next.hidden = gallery.media.length === 1;
}

document.addEventListener('click', event => {const button=event.target.closest('[data-product] .photo');if(!button)return;activeRow=button.closest('[data-product]');showMedia(Number(activeRow.dataset.view));viewer.showModal();});
window.refreshCatalogue=()=>{groups=Array.from(document.querySelectorAll('.group'));updateCatalogue();};
previous.addEventListener('click', () => showMedia(position - 1));
next.addEventListener('click', () => showMedia(position + 1));
document.getElementById('close-view').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => stage.replaceChildren());
viewer.addEventListener('keydown', event => {
  if (event.target.tagName === 'VIDEO') return;
  if (event.key === 'ArrowLeft') showMedia(position - 1);
  if (event.key === 'ArrowRight') showMedia(position + 1);
});
