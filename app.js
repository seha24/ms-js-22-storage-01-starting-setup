/*
const storeBtn = document.getElementById('store-btn');
const retrBtn = document.getElementById('retrieve-btn');

const dbRequest = indexedDB.open('StorageDummy', 1);

dbRequest.onupgradeneeded = function (event) {
  const db = event.target.result; //Hold access to the Database (StorageDummy) that was created

  //Database Configuration
  // objStore hold acces to the ObjectStore 'products'
  const objStore = db.createObjectStore('products', { keyPath: 'id' }); // products is the name of the objectStore

  objStore.transaction.oncomplete = function (event) {
    const productsStore = db.transaction('products', 'readwrite').objectStore('products');

    productsStore.add({ id: 'p1', title: 'THE first product', price: 12.99, tags: ['expensive', 'luxury'] });
  };
};

dbRequest.onerror = function (event) {
  console.log('ERROR!');
};

storeBtn.addEventListener('click', () => {});

retrBtn.addEventListener('click', () => {});
*/

const storeBtn = document.getElementById('store-btn');
const retrBtn = document.getElementById('retrieve-btn');

const dbRequest = indexedDB.open('StorageDummy', 1);

let db;

dbRequest.onsuccess = function (event) {
  db = event.target.result; //Hold access to the Database (StorageDummy) that was created
};

dbRequest.onupgradeneeded = function (event) {
  db = event.target.result; //Hold access to the Database (StorageDummy) that was created

  //Database Configuration
  // objStore hold acces to the ObjectStore 'products'
  const objStore = db.createObjectStore('products', { keyPath: 'id' }); // products is the name of the objectStore

  objStore.transaction.oncomplete = function (event) {
    const productsStore = db.transaction('products', 'readwrite').objectStore('products');

    productsStore.add({ id: 'p1', title: 'THE first product', price: 12.99, tags: ['expensive', 'luxury'] });
  };
};

dbRequest.onerror = function (event) {
  console.log('ERROR!');
};

storeBtn.addEventListener('click', () => {
  if (!db) {
    return;
  }

  const productsStore = db.transaction('products', 'readwrite').objectStore('products');
  productsStore.add({ id: 'p2', title: 'THE second product', price: 29.99, tags: ['expensive', 'luxury'] });
});

retrBtn.addEventListener('click', () => {
  const productsStore = db.transaction('products', 'readwrite').objectStore('products');
  const request = productsStore.get('p2');

  request.onsuccess = function () {
    console.log(request.result);
  };
});
