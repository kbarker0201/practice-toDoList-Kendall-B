let list = ["Learn React", "Build a project", "Read documentation"];

function ToDoList() {
    return (
        <div>
            <ul style={{ textAlign: "left", fontFamily: "monospace", fontSize: "18px", margins: "5px"}}>
                <li>{list[0]}</li>
                <li>{list[1]}</li>
                <li>{list[2]}</li>
            </ul>
        </div>
    );
}

export default ToDoList;