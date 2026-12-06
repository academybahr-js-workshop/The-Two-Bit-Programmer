import { idGenerator } from "../../package/idGenerator.js";

const initialDataBase = JSON.parse(
  localStorage.getItem("hyperMarketInitialdataBase"),
);

const splitedEndPointFn = (endPoint) => {
  let splitedEndPoint = endPoint.split("/");
  splitedEndPoint = splitedEndPoint.slice(1, splitedEndPoint.length);
  return splitedEndPoint;
};

export const http = {
  get: (endPoint) => {
    let source = null;
    let splitedEndPoint = splitedEndPointFn(endPoint);

    const splitedEndPointValidation = splitedEndPoint.some(
      (item) => !isNaN(item),
    );

    if (splitedEndPointValidation) {
      const newEndPoint = splitedEndPoint[0];
      const id = Number(splitedEndPoint[1]);

      let data = initialDataBase[newEndPoint];
      data = data.find((user) => user.id === id);
      source = data;
    } else {
      const newEndPoint = splitedEndPoint[0];
      let data = initialDataBase[newEndPoint];
      source = data;
    }
    return source;
  },

  post: (endPoint, data) => {
    let splitedEndPoint = splitedEndPointFn(endPoint)[0];

    const selectData = initialDataBase[splitedEndPoint];
    selectData.push({ id: idGenerator(selectData), ...data });

    initialDataBase[splitedEndPoint] = selectData;

    localStorage.setItem(
      "hyperMarketInitialdataBase",
      JSON.stringify(initialDataBase),
    );
  },
};