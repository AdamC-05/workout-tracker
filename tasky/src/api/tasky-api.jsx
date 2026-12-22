export const getTasks = async (muscleGroup = "") => {
    const query = muscleGroup ? `?muscleGroup=${encodeURIComponent(muscleGroup)}` : "";

    const response = await fetch(
        `http://localhost:8080/api/workouts${query}`, {
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    if (!response.ok) {
        throw new Error("Unable to load workouts");
    }

    const tasks = await response.json();

    if (!Array.isArray(tasks)) {
        throw new Error("Unable to load workouts");
    }

    return tasks;
};

export const addTask = async(data) => {
    const res = await fetch(
        `http://localhost:8080/api/workouts`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
        return res.json();
};

export const deleteTask = async (id) => {
    const res =  fetch(
        `http://localhost:8080/api/workouts/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return res;
};

export const updateTask = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/workouts/${data._id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
        return res.json();
};

export const login = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};

export const signup = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users?action=register', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};