


    class Student {
        constructor(name, subject) {
            this.name = name;
            this.subject = subject;
        }

        greet() {
            return `Hello, ${this.name}`;
        }
    }

    const pqr = new Student("Abhishek", "Mongo");
    const message = pqr.greet();
    console.log(message);


