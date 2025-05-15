export const getTempIdGenerator = () => {
  let idCounter = 0;

  return () => -(1 + idCounter++);
};

export const isTempId = (id: number) => id < 0;
