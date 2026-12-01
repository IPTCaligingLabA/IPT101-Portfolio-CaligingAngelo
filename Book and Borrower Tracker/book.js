// book.js
export const book = {
    title: "Dune",
    author: "Frank Herbet",
    relesedYear: "1965",


  getBookInfo() {
    return `${this.title} by ${this.author} (${this.year})`;
  }
};

// exported student 
export const student = {
  studentName: "Angelo Caliging",
  studentId: "2026-6862",
  courseYear: "BSIT - 2nd Year",


  getStudentInfo() {
    return `${this.studentName} [ID: ${this.studentId}] - ${this.courseYear}`;
  }
};