/**
 * Finds an item by its ID.
 *
 * @template T - The type of items in the array, which must have an `id` property of type number.
 * @param {number} id - The ID of the item to find.
 * @param {T[]} array - The array of items to search.
 * @returns {T | undefined} The item with the specified ID, or undefined if not found.
 */
const findById = <T extends { id: number }>(
	id: number,
	array: T[]
): T | undefined => {
	return array.find((item: T) => item.id === id);
};

export default findById;
