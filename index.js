const student= {name: "krystian pieczykolan",age: 30}

student.major= "informatyka";

student.introduce = function(){
    console.log("czesc jestem" + student.name + "mam" + student.age + "i studiuje " + student.major );
}

student.grades = [4, 5, 3];

student.getAverage = function() {
    const sum = this.grades.reduce((acc, grade) => acc + grade, 0);
    return sum / this.grades.length;
};

delete student.age;

student.introduce();

