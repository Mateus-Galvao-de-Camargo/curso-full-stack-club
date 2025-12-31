const loadProducts = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      //   reject("Falhou nos produtos");
      resolve([
        { id: 1, name: "MacBook", price: 1200 },
        { id: 2, name: "Iphone", price: 800 },
      ]);
    }, 2000);
  });
};

const loadCategories = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject("Falhou nas categorias");
      //   resolve([
      //     { id: 1, name: "Notebooks" },
      //     { id: 2, name: "Smartphones" },
      //   ]);
    }, 2000);
  });
};

const loadUsers = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      //   reject("Falhou nos usuários");
      resolve([
        { id: 1, name: "Mateus" },
        { id: 2, name: "João" },
      ]);
    }, 2000);
  });
};

const initSemPromiseAll = async () => {
  try {
    const products = await loadProducts();
    const categories = await loadCategories();
    const users = await loadUsers();

    console.log("Products:", products);
    console.log("Categories:", categories);
    console.log("Users:", users);
  } catch (error) {
    console.error("Error loading data:", error);
  }
};

const initComPromiseAll = async () => {
  try {
    const [products, categories, users] = await Promise.all([
      loadProducts(),
      loadCategories(),
      loadUsers(),
    ]);

    console.log("Products:", products);
    console.log("Categories:", categories);
    console.log("Users:", users);
  } catch (error) {
    console.error("Error loading data:", error);
  }
};

const initComPromiseAllSettled = async () => {
  const results = await Promise.allSettled([
    loadProducts(),
    loadCategories(),
    loadUsers(),
  ]);

  console.log("Results:", results);

    results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`Promise ${index + 1} fulfilled with value:`, result.value);
    } else {
      console.error(`Promise ${index + 1} rejected with reason:`, result.reason);
    }
  });
};

console.time("tempo-de-resposta");

// Demora 6 segundos
// initSemPromiseAll().then(() => {
//   console.timeEnd('tempo-de-resposta');
// });

// Demora 2 segundos
// Se uma promise falhar, todas falham
// initComPromiseAll().then(() => {
//   console.timeEnd("tempo-de-resposta");
// });

// Demora 2 segundos
// Mesmo que uma promise falhe, as outras continuam
initComPromiseAllSettled().then(() => {
  console.timeEnd("tempo-de-resposta");
});
