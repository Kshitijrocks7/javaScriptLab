function person(fname,age)
    {
        this.fname=fname
        this.age=age
    }
person.prototype.display=function(){
    console.log(`Name:${this.fname} and Age:${this.age}`)
}

const p1=new person("Kshitij","21")
p1.display()