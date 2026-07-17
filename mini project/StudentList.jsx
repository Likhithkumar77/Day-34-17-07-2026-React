import { useContext, useEffect } from "react";

import { StudentContext } from "../mini project/StudentContext";

import { getStudents } from "../mini project/Api";

import StudentCard from "./StudentCard";

function StudentList() {

    const { students, setStudents } =
        useContext(StudentContext);

    useEffect(() => {

        loadStudents();

    }, []);

    const loadStudents = async () => {

        const response = await getStudents();

        setStudents(response.data);

    };

    return (

        <div>

            {students.map(student => (

                <StudentCard

                    key={student.id}

                    student={student}

                />

            ))}

        </div>

    );
}

export default StudentList;