	
let student = {
    name: "Alice Johnson",
    grade: 75,
    subjects: ["Math", "Science", "English"],
    
    displayInfo: function () {
        console.log(`Name: ${this.name}`);
        console.log(`Grade: ${this.grade}`);
        console.log(`Subjects: ${this.subjects.join(", ")}`);
    }
};


function evaluateStudent(studentObj) {
    studentObj.passed = studentObj.grade >= 60;
}


evaluateStudent(student);


student.displayInfo();


console.log("\nAll Student Object Properties:");
for (let key in student) {
    if (typeof student[key] !== 'function') {
        console.log(`${key}: ${student[key]}`);
    } else {
        console.log(`${key}: [Function]`);
    }
}		
