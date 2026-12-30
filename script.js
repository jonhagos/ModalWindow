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
 

butCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function(e){
  console.log(e.key);
  if (e.key === 'Escape' && !modal.classList.contains('hidden')){
    closeModal();
  }
});

/*
butCloseModal.addEventListener('click', function(){
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
})
overlay.addEventListener('click', function(){
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
});*/