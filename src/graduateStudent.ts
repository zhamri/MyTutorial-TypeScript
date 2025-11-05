import {Student} from "./student";

class GraduateStudent extends Student {
    private thesisTitle: string;

    constructor(name: string, matric: string, course: string, thesisTitle: string) {
        super(name, matric, course);
        this.thesisTitle = thesisTitle;
    }

    displayInfo(): void {
        super.displayInfo();
        console.log(`Thesis Title: ${this.thesisTitle}`);
    }
}

const g1 = new GraduateStudent("Aina", "273456", "STIWK3014 Real-time Programming", "Kafka Stream Processing");
g1.displayInfo();
