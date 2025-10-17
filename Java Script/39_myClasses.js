class student{
    
    constructor(name , enrollment_no, Sub){
        this.name = name;
        this.enrollment_no = enrollment_no
        this.Sub = Sub

    }

    change_to_uppercase(){
        return `${this.name.toUpperCase()}`
    }
}

const st = new student("Rahim", 9472, "Histroy");
console.log(st);
const gal = st.change_to_uppercase();
console.log(gal)
