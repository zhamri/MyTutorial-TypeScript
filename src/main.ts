import { Lecturer } from "./lecturer";
import { WebCourse } from "./webCourse";

const lecturer = new Lecturer("Dr. Zhamri", "zhamri@uum.edu.my", "SOC");
const course = new WebCourse("STIWK2124", "Web Engineering", "A252");

lecturer.displayInfo();
console.log("--------------------");
course.displayCourse();
