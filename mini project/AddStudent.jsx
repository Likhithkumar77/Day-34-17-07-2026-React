import { useState } from "react";

function AddStudent({ addNewStudent }) {

    const [name, setName] = useState("");

    const submit = () => {

        if (!name) return;

        addNewStudent({

            id: Date.now(),

            name,

            email: "new@gmail.com",

            phone: "9999999999"

        });

        setName("");

    };

    return (

        <div>

            <input

                type="text"

                placeholder="Student Name"

                value={name}

                onChange={(e) =>

                    setName(e.target.value)

                }

            />

            <button onClick={submit}>

                Add Student

            </button>

        </div>

    );

}

export default AddStudent;