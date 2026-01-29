// console.log(document.cookie);

const storeBtn = document.getElementById('store-btn');
const retrBtn = document.getElementById('retrieve-btn');

storeBtn.addEventListener('click', () => {
  const userId = 'user123';
  const user = { name: 'Jack', age: '36' };

  // document.cookie = `uid=${userId}; expires=`; //see MDN
  document.cookie = `uid=${userId}; max-age=360`;
  document.cookie = `user=${JSON.stringify(user)}`;
});

retrBtn.addEventListener('click', () => {
  console.log(document.cookie);
  // console.log(document.cookie.split(';'));

  const cookieData = document.cookie.split(';');

  const data = cookieData.map((i) => {
    return i.trim();
  });

  console.log(data[1].split('=')[1]); //log the user value
  // console.log(data[0].split('=')[1]); //log the user value
});
