import axios from "axios";

const API =
    "https://jsonplaceholder.typicode.com/users";

export const getStudents = async () => {
    return await axios.get(API);
};