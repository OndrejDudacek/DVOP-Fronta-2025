const findById = <T extends { id: number }>(id: number, array: T[]): T | undefined => {
    return array.find((item: T) => item.id === id);
};

export default findById;