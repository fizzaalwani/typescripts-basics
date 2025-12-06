

class BankAccount{
    public owner:string

    private balance =0

    constructor(owner: string){
        this.owner=owner
    }


    #otp=1345

    deposit(amount:number){
        if(amount>0 ) this.balance+=amount
    }

    getBalance(){
        return this.balance
    }

    verifyOTP(code : number){
        return this.#otp===code
    }

}


const acc1=new BankAccount("abiha")
acc1.deposit(5000)
acc1.getBalance()

