import { createContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from 'uuid';

const MyContext = createContext();

const MyContextProvider = ({ children }) => {

    const [user, setUser] = useState([]);
    const [completedTasks, setCompletedTasks] = useState([]);

    // Load data from localStorage
    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("userData")) || [];
        setUser(data);
    }, []);

    const addToComplete = (task) => {
        setCompletedTasks((prev) => [...prev, task])
    }

    const addUser = (data) => {
        const newUser = { ...data, id: uuidv4() };
        const updatedData = [...user, newUser];
        setUser(updatedData);
        localStorage.setItem("userData", JSON.stringify(updatedData));
    };

    // Delete function
    const deleteUser = (id) => {
        const updatedData = user.filter(item => item.id !== id);


        setUser(updatedData); // React update
        localStorage.setItem("userData", JSON.stringify(updatedData)); // storage update
    };

    return (
        <MyContext.Provider value={{ user, deleteUser, addUser, setCompletedTasks, completedTasks, addToComplete }}>
            {children}
        </MyContext.Provider>
    );
};

export { MyContext, MyContextProvider };