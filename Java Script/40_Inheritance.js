

class BSNL{
    constructor(Sim, Router, Id, name) {
        this.Sim = Sim
        this.Router = Router
        this.Id = Id
        this.name = name;
    }

    getClarification(){
        if(this.Id === 94 ){
            console.log("This is a sim");
            
        }
        else if(this.Id == 70){
            console.log("This is a Router");
        }
        else{
            console.log("back-chodi mat kar ghode")
        }

    }
}
class company extends BSNL{
    constructor(name, Id){
        super(name)
        this.Id = Id

    }

    print(){
        console.log(`The Id is ${this.Id} and The name is ${this.name}`);
        
    }
    
}


const Zinq = new company("Complain", 7345);
Zinq.print();




