// access >> modify 
//  Also called Encapsulation

class BankAccount {
  public readonly userId: number;
  public userName: string;
  protected userBalance: number;

  constructor(userId: number, userName: string, userBalance: number) {
    this.userId = userId;
    this.userName = userName;
    this.userBalance = userBalance;
  }

   addBalance(balance: number) {
    // this.userBalance = this.userBalance + balance;
    this.userBalance += balance;
  }
}

class StudentBankAccount extends BankAccount {
  test() {
    this.userBalance;
  }
}

const RakibBhaiAccount = new BankAccount(111, "Rakib", 20);

RakibBhaiAccount.addBalance(100);
RakibBhaiAccount.addBalance(50);
RakibBhaiAccount.addBalance(80);

console.log(RakibBhaiAccount);