//* Exercise 1 - Create a Simple Object - Book *//
const book = {
    title: "Diary of a Wimpy Kid",
    author: "Jeff Kinney",
    author: {
        firstName: "Jeff",
        lastName: "Kinney",
        pages: 224,
        read () {
            console.log(`Currently reading "${this.title}" by ${this.author.firstName} ${this.author.lastName}.`);
        }
    }           
};

//* Exercise 2 - Building a Constructor Function - Animal *//
function Animal(name, species, sound) {
    this.species = cat;
    this.name = Menew; 
    this.sound = meow;
    this.makeSound = function() {
        console.log(`${this.name} the ${this.species} says ${this.sound}`);
    };
}

//* Exercise 3 - Expand the Blueprint - Student *//
function Student(name, age, grade) {
    this.name = name;
    this.grade = grade;
    this.subject = subject;

    Student.prototype.introduce = function() {
        console.log(`Hi, I am  ${this.name}, studying ${this.subject} in grade ${this.grade}.`);
    };
    
    Student.prototype.finishesSchoolYear = function() {
        if (this.grade >= 12) {
            console.log(`Congratulations, ${this.name} has graduated!`);
            return;
        }

        console.log(`Congratulations, ${this.name} has gradulated!`);
    }
 };
 
 const alexa = new Student("Alexa", 14, "Mathematics");
 const brian = new Student("Brian", 17, "History");
 const sassy = new Student("Sassy", 18, "Biology");

    alexa.introduce(); // Hi, I am Alexa, studying Mathematics in grade 9.
    brian.introduce(); // Hi, I am Brian, studying History in grade 11.
    sassy.introduce(); // Hi, I am Sassy, studying Biology in grade 12.

    alexa.finishesSchoolYear(); // Congratulations, Alexa has advanced to grade 10.
    brian.finishesSchoolYear(); // Congratulations, Brian has advanced to grade 12.
    sassy.finishesSchoolYear(); // Congratulations, Sassy has graduated!

    console.log(alexa.grade);
    console.log(brian.grade);
    console.log(sassy.grade);