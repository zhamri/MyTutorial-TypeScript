import { IPerson } from "./iPerson";

export class Lecturer implements IPerson {
    name: string;
    email: string;
    department: string;

    constructor(name: string, email: string, department: string) {
        this.name = name;
        this.email = email;
        this.department = department;
    }

    displayInfo(): void {
        console.log(`Name: ${this.name}`);
        console.log(`Email: ${this.email}`);
        console.log(`Department: ${this.department}`);
    }
}

const l1 = new Lecturer("Dr. Zhamri", "zhamri@uum.edu.my", "School of Computing");
l1.displayInfo();
