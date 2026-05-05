class BankAccount {
  public readonly userId: number;
  public userName: string;
  protected userBalance: number;

  constructor(userId: number, userName: string, userBalance: number) {
    this.userId = userId;
    this.userName = userName;
    this.userBalance = userBalance;
  }

  // setter use
   set addBalance(balance: number) {
    this.userBalance = this.userBalance + balance;
  }
  // getter use
   get getBalance(){
    return this.userBalance
  }
}

const RakibBhaiAccount = new BankAccount(111, "Rakib", 20);

RakibBhaiAccount.addBalance =100;
RakibBhaiAccount.addBalance=500;

// getter
console.log(RakibBhaiAccount.getBalance)

// setter
// console.log(RakibBhaiAccount)
