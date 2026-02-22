import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashCan } from '@fortawesome/free-solid-svg-icons';
import './Home.css';

const username = 'LourdesMiranda'
const BASE_URL_USERS = 'https://playground.4geeks.com/todo/users/'
const BASE_URL_TODOS = 'https://playground.4geeks.com/todo/todos/'

const Home = () => {
    const [inputValue, setInputValue] = useState('');
    const [todos, setTodos] = useState([]);


    const createProfile = {
        method: "POST",
    };

    const deleteTodo = {
        method: "DELETE",
    };

    const createTodo = {
        method: "POST",
        headers: { "Content-Type": "application/json" }
    }


    const getAllData = async () => {
        try {
            const response = await fetch(`${BASE_URL_USERS}${username}`);

            if (!response.ok) {

                if (response.status === 404) {
                    console.log("¡Son más de las 12! El usuario no existe. Creando...");
                    await fetch(`${BASE_URL_USERS}${username}`, createProfile);
                    return [];
                } else {
                    throw new Error("La API tiene un problema grave");
                }
            }
            const data = await response.json();
            return data;

        } catch (error) {
            console.error("Ha pasado esto:", error.message);
        }
    };

    const addTask = async (textoDeLaTarea) => {
        try {
            const nuevaTarea = { label: textoDeLaTarea, is_done: false };
            const response = await fetch(`${BASE_URL_TODOS}${username}`, { ...createTodo, body: JSON.stringify(nuevaTarea) }
            );

            if (!response.ok) {
                throw new Error("No se pudo guardar la tarea");
            }
            const data = await response.json();
            setTodos([...todos, data]);
            setInputValue("");

        } catch (error) {
            console.error("Error al añadir tarea:", error.message);
        }
    };

    const deleteData = async (id) => {
        try {
            const response = await fetch(`${BASE_URL_TODOS}${id}`, deleteTodo);
            if (response.ok) {
                setTodos(todos.filter((t) => t.id !== id));
                console.log("Tarea eliminada correctamente");
            } else {
                throw new Error("No se pudo borrar la tarea");
            }
        } catch (error) {
            console.error("Error al borrar tarea:", error.message);
        }
    };

    useEffect(() => {

        const cargarTareas = async () => {
            const datos = await getAllData();

            if (datos) {
                setTodos(datos.todos || datos);
            }
        };
        cargarTareas();

    }, []);


    return (
        <div className="container backGro">
            <div className="boxNew">
                <h2>To do List</h2>
                <ul>
                    <li className="item-lista">
                        <input
                            type="text"
                            onChange={e => setInputValue(e.target.value)}
                            value={inputValue}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" && inputValue.trim() !== "") {
                                    addTask(inputValue.trim());
                                }
                            }}
                            placeholder="¿Quieres añadir tareas? ✎"
                        />
                    </li>

                    {todos.map((t, index) => (
                        <li key={t.id || index} className="item-lista">
                            <span>{t.label}</span>
                            <FontAwesomeIcon
                                icon={faTrashCan}
                                className="icono-basura"
                                onClick={() => deleteData(t.id)}
                            />
                        </li>
                    ))}
                </ul>

                <div className="footer-contador">
                    {todos.length === 0 ? "No hay tareas, añade una." : `${todos.length} tareas pendientes`}
                </div>
            </div>
        </div>
    );
};

export default Home;