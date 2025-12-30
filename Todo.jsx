import React, { useState, useEffect } from 'react';
import './Todo.css';

export default function Todo() {

    const [text, setText] = useState('');
    const [state, setState] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    // 🔹 Load data from localStorage (runs once)
    useEffect(() => {
        const savedTodo = JSON.parse(localStorage.getItem("todos"));
        if (savedTodo) {
            setState(savedTodo);
        }
    }, []);

    // 🔹 Save data to localStorage (runs when state changes)
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(state));
    }, [state]);

    function addText(e) {
        setText(e.target.value);
    }

    function HandSubmit(e) {
        e.preventDefault();

        if (editIndex !== null) {
            const updatedState = [...state];
            updatedState[editIndex] = text;
            setState(updatedState);
            setEditIndex(null);
        } else {
            setState([...state, text]);
        }
        setText('');
    }

    function deleteBtn(id) {
        const del = state.filter((_, i) => i !== id);
        setState(del);
    }

    function editBtn(id) {
        setText(state[id]);
        setEditIndex(id);
    }

    return (
        <div>
            <h1>Todo List</h1>

            <form onSubmit={HandSubmit}>
                <input
                    type="text"
                    placeholder="Enter The Name"
                    value={text}
                    onChange={addText}
                    className="btn"
                />
                <input
                    type="submit"
                    value={editIndex !== null ? "Update" : "Add"}
                    className="btn"
                />
            </form>

            {state.map((el, i) => (
                <div className="card" key={i}>
                    <li style={{ marginTop: "10px", fontSize: "25px" }}>{el}</li>
                    <button onClick={() => editBtn(i)} className="btn">Edit</button>
                    <button onClick={() => deleteBtn(i)} className="btn">Delete</button>
                </div>
            ))}
        </div>
    );
}
