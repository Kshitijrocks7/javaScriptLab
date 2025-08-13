class student
{
    constructor(sname,dept)
    {
        this.sname=sname
        this.dept=dept
    }
        display()
    {
        console.log(`The name is ${this.sname} and dept is ${this.dept}`)
    }
}
let s1=new student("kshitij","CSE")
s1.display()