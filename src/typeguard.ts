//  type guard
//  type of

type examp = number | string;

const add = (num1:examp, num2:examp) =>{
    if(typeof num1 === "number" && num2 === "number") {
        return num1 + num2
    }
    else{
        num1.toString() + num2.toString()
    }
}
add(2,3);
add("2",3);
add(2,"3");
add("2","3");


// in guard
type NormalUser = {
    name:string;
}
type AdminUser = {
    name:string;
    role:"Admin";
}

const getUserInfo = (user:NormalUser | AdminUser) => {
    if("role" in user){
        console.log(`${user.name} and his Role is: ${user.role}`)
    }else{
        console.log(`${user.name}`)
    }
}
getUserInfo({name:"Normal", role:"Admin"});