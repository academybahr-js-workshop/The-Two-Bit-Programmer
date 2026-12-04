const store = {
  users: [
    {
      id: 1,
      userName: "Ali",
      emailOrNumber: "ali@gmail.com",
      password: "ali123456@",
    },
    {
      id: 2,
      userName: "Reza",
      emailOrNumber: "reza@gmail.com",
      password: "reza123456@",
    },
    {
      id: 3,
      userName: "Arman",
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
  console.log("getDataBase => ", getDataBase);
};