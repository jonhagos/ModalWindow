'use strict';
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const butCloseModal = document.querySelector('.close-modal');
const butsOpenModal = document.querySelectorAll('.show-modal');
console.log(butsOpenModal);
console.log(butCloseModal);

const openModal = function(){
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
}
const closeModal =function(){
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
}

for ( let i = 0; i < butsOpenModal.length; i++)
butsOpenModal[i].addEventListener('click', openModal);
 /* console.log('function clicked');
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
*/


butCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

/*
butCloseModal.addEventListener('click', function(){
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
})
overlay.addEventListener('click', function(){
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
});*/