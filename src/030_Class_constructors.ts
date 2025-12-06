

class User125{
    id:string;
    name:string;
    email? :string

    constructor(id: string,name :string, email? :string){
        this.id=id
        this.name=name
        if(email) this.email=email
    }
}

const test=new User125('12','dua')