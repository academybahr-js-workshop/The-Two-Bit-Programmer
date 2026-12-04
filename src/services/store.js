const store = {
  users: [
    {
      id: 1,
      emailOrNumber: "ali@gmail.com",
      password: "ali123456@",
    },
    {
      id: 2,
      emailOrNumber: "reza@gmail.com",
      password: "reza123456@",
    },
    {
      id: 3,
      emailOrNumber: "arman@gmail.com",
      password: "arman123456@",
    },
  ],
};

export const createDataBase = () => {
  const getDataBase = localStorage.getItem("hyperMarketInitialdataBase");

  if (!getDataBase) {
    localStorage.setItem("hyperMarketInitialdataBase", JSON.stringify(store));
  }
};