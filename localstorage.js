/*
const storeBtn = document.getElementById('store-btn');
const retrBtn = document.getElementById('retrieve-btn');

const userId = 'user123';

const user = {
  name: 'John',
  age: 35,
  hobbies: ['Sports', 'Coding'],
};

storeBtn.addEventListener('click', () => {
  localStorage.setItem('uid', userId);
  localStorage.setItem('user', JSON.stringify(user));
});

retrBtn.addEventListener('click', () => {
  const extractedId = localStorage.getItem('uid');
  const extractedUser = JSON.parse(localStorage.getItem('user'));

  if (extractedId) {
    console.log('Got the id: -' + extractedId);
  } else {
    console.log('Could not find id.');
  }

  if (extractedUser) {
    console.log('Got the user: -', extractedUser);
  } else {
    console.log('Could not find user.');
  }
});
*/

const storeBtn = document.getElementById('store-btn');
const retrBtn = document.getElementById('retrieve-btn');

const userId = 'user123';

const user = {
  name: 'John',
  age: 35,
  hobbies: ['Sports', 'Coding'],
};

storeBtn.addEventListener('click', () => {
  sessionStorage.setItem('uid', userId);
  localStorage.setItem('user', JSON.stringify(user));
});

retrBtn.addEventListener('click', () => {
  const extractedId = sessionStorage.getItem('uid');
  const extractedUser = JSON.parse(localStorage.getItem('user'));

  if (extractedId) {
    console.log('Got the id: -' + extractedId);
  } else {
    console.log('Could not find id.');
  }

  if (extractedUser) {
    console.log('Got the user: -', extractedUser);
  } else {
    console.log('Could not find user.');
  }
});
